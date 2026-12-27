import { defineField, defineType, type FieldDefinition } from 'sanity';
import { dictionaries } from '../../i18n/dictionaries';
import { arrayItemTypeName, localizedTypeFor } from '../lib/localized';

const SECTIONS: Record<string, { title: string; description?: string }> = {
  meta: { title: 'SEO', description: 'Judul & deskripsi halaman untuk Google dan media sosial.' },
  nav: { title: 'Navigation' },
  hero: { title: 'Hero' },
  highlights: { title: 'Product Highlights' },
  products: { title: 'Products' },
  palatability: { title: 'Palatability Proof' },
  stories: { title: 'Stories' },
  simulator: { title: 'Savings Calculator' },
  faq: { title: 'FAQ' },
  consultation: { title: 'Order & Collaboration' },
  footer: { title: 'Footer' },
  legal: { title: 'Legal Pages' },
};

const FIELD_HELP: Record<string, string> = {
  'meta.title': 'Ideal 50-60 karakter.',
  'meta.description': 'Ideal 120-160 karakter.',
  'hero.title': 'Pertahankan placeholder {highlight}; diganti dengan teks "Highlight" berwarna hijau.',
  'products.perks.icon': 'Nama ikon Lucide (clock, trending-down, leaf, truck).',
};

function titleFromKey(key: string): string {
  const spaced = key.replace(/([A-Z])/g, ' $1').replace(/(\d+)/g, ' $1').trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function fieldsFromShape(shape: Record<string, unknown>, path: string): FieldDefinition[] {
  return Object.entries(shape).map(([key, value]) => {
    const fieldPath = `${path}.${key}`;
    const common = { name: key, title: titleFromKey(key), description: FIELD_HELP[fieldPath] };

    if (typeof value === 'string') {
      return defineField({ ...common, type: localizedTypeFor(value) });
    }
    if (Array.isArray(value)) {
      const item = value[0] as Record<string, unknown>;
      return defineField({
        ...common,
        type: 'array',
        of: [
          {
            type: 'object',
            name: arrayItemTypeName(key),
            fields: fieldsFromShape(item, fieldPath),
            preview: {
              select: {
                title: 'name.en',
                subtitle: 'name.id',
                titleAlt: 'title.en',
                subtitleAlt: 'title.id',
                question: 'question.en',
                questionId: 'question.id',
                line1: 'line1.en',
                line1Id: 'line1.id',
              },
              prepare: (s: Record<string, string | undefined>) => ({
                title: s.title ?? s.titleAlt ?? s.question ?? s.line1 ?? 'Item',
                subtitle: s.subtitle ?? s.subtitleAlt ?? s.questionId ?? s.line1Id,
              }),
            },
          },
        ],
      });
    }
    return defineField({
      ...common,
      type: 'object',
      options: { collapsible: true, collapsed: false },
      fields: fieldsFromShape(value as Record<string, unknown>, fieldPath),
    });
  });
}

const imageWithAlt = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: 'image',
    options: { hotspot: true },
    fields: [{ name: 'alt', title: 'Alt text', type: 'string', description: 'Deskripsi gambar untuk aksesibilitas & SEO.' }],
  });

const shape = dictionaries.en as unknown as Record<string, Record<string, unknown>>;

export const landingPage = defineType({
  name: 'landingPage',
  title: 'Landing page',
  type: 'document',
  groups: [
    { name: 'meta', title: 'SEO', default: true },
    { name: 'media', title: 'Images & video' },
    ...Object.keys(shape)
      .filter((key) => key !== 'meta')
      .map((key) => ({ name: key, title: SECTIONS[key]?.title ?? titleFromKey(key) })),
  ],
  fields: [
    ...Object.entries(shape).map(([key, value]) =>
      defineField({
        name: key,
        title: SECTIONS[key]?.title ?? titleFromKey(key),
        description: SECTIONS[key]?.description,
        type: 'object',
        group: key,
        fields: fieldsFromShape(value, key),
      }),
    ),
    imageWithAlt('ogImage', 'Social share image (OG)', 'Gambar saat link dibagikan. Ukuran ideal 1200 x 630 px.'),
    defineField({
      name: 'keywords',
      title: 'SEO keywords',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      group: 'meta',
    }),
    defineField({ name: 'noIndex', title: 'Hide from search engines (noindex)', type: 'boolean', initialValue: false, group: 'meta' }),

    imageWithAlt('logo', 'Logo'),
    defineField({ name: 'heroVideoUrl', title: 'Hero video URL (optional)', type: 'url' }),
    imageWithAlt('palatabilityImage', 'Palatability image'),
    defineField({ name: 'palatabilityVideoUrl', title: 'Palatability direct MP4 video URL', type: 'url' }),
    defineField({
      name: 'storyImages',
      title: 'Story images',
      description: 'Foto testimoni (portrait 9:16), ditampilkan 4 kolom.',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', title: 'Alt text', type: 'string' }] }],
      validation: (rule) => rule.max(8),
    }),
    imageWithAlt('partnersImage', 'Partners logo strip'),
  ].map((field) => {
    if (['ogImage', 'keywords', 'noIndex'].includes(field.name)) return { ...field, group: 'meta' };
    if (!(field.name in shape)) return { ...field, group: 'media' };
    return field;
  }),
  preview: {
    prepare: () => ({ title: 'Landing page' }),
  },
});
