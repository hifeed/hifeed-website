import { dictionaries, type Dictionary, type Locale } from '../i18n/dictionaries';
import { client, imageUrl, type ImageWithAlt } from './lib/client';
import { delocalize, mergeContent } from './lib/localized';
import { LANDING_PAGE_ID, SITE_SETTINGS_ID, CARBON_ACCOUNTING_ID, SANITY_CACHE_TAG } from './env';
import { carbonFromSanity } from './lib/carbonMapping';
import { DEFAULT_SETTINGS, type SiteSettings } from './siteDefaults';
import { DEFAULT_CARBON_DATA, type CarbonDataset } from '../lib/mrv/carbon';
import { LOCALIZED_KEYWORDS } from '../lib/seo';

export type { SiteSettings };

export interface SiteMedia {
  logo: string;
  heroVideoUrl: string;
  palatabilityImage: { src: string; alt: string };
  palatabilityVideoUrl: string;
  storyImages: Array<{ src: string; alt: string }>;
  partnersImage: string;
}

export interface SiteSeo {
  ogImage: { url: string; width: number; height: number; alt?: string };
  keywords: string[];
  noIndex: boolean;
}

export interface SiteContent {
  dictionary: Dictionary;
  media: SiteMedia;
  settings: SiteSettings;
  seo: SiteSeo;
  source: 'sanity' | 'static';
}

export const DEFAULT_MEDIA: SiteMedia = {
  logo: '/hifeed_logo.png',
  heroVideoUrl: '',
  palatabilityImage: { src: '/cettle-feed-pellets.jpg', alt: 'HiFeed Complete Feed Pellets KOPT 1-1' },
  palatabilityVideoUrl: '/videos/palatability.mp4',
  storyImages: [1, 2, 3, 4].map((i) => ({ src: `/stories_${i}.webp`, alt: `HiFeed farmer field story ${i}` })),
  partnersImage: '/partner.png',
};

export const DEFAULT_KEYWORDS = LOCALIZED_KEYWORDS.en;

const DEFAULT_OG_IMAGE = { url: '/images/og-hifeed.jpg', width: 1200, height: 630 };

type LandingPageDoc = Record<string, unknown> & {
  ogImage?: ImageWithAlt;
  keywords?: string[];
  noIndex?: boolean;
  logo?: ImageWithAlt;
  heroVideoUrl?: string;
  palatabilityImage?: ImageWithAlt;
  palatabilityVideoUrl?: string;
  storyImages?: ImageWithAlt[];
  partnersImage?: ImageWithAlt;
};

const SITE_QUERY = `{
  "page": *[_type == "landingPage" && _id == $pageId][0],
  "settings": *[_type == "siteSettings" && _id == $settingsId][0]
}`;

function mergeSettings(doc: Partial<SiteSettings> | null | undefined): SiteSettings {
  const entries = Object.entries(DEFAULT_SETTINGS).map(([key, fallback]) => {
    const value = doc?.[key as keyof SiteSettings];
    return [key, typeof value === 'string' && value.trim() ? value.trim() : fallback];
  });
  return Object.fromEntries(entries) as SiteSettings;
}

function staticContent(locale: Locale): SiteContent {
  return {
    dictionary: dictionaries[locale],
    media: DEFAULT_MEDIA,
    settings: DEFAULT_SETTINGS,
    seo: { ogImage: DEFAULT_OG_IMAGE, keywords: LOCALIZED_KEYWORDS[locale], noIndex: false },
    source: 'static',
  };
}

export async function getSiteContent(locale: Locale): Promise<SiteContent> {
  if (!client) return staticContent(locale);

  let doc: LandingPageDoc | null = null;
  let settingsDoc: Partial<SiteSettings> | null = null;
  try {
    const result = await client.fetch<{ page: LandingPageDoc | null; settings: Partial<SiteSettings> | null }>(
      SITE_QUERY,
      { pageId: LANDING_PAGE_ID, settingsId: SITE_SETTINGS_ID },
      { next: { tags: [SANITY_CACHE_TAG] } },
    );
    doc = result.page;
    settingsDoc = result.settings;
  } catch (error) {
    console.error('[sanity] Failed to fetch site content, using built-in content.', error);
  }
  if (!doc) return { ...staticContent(locale), settings: mergeSettings(settingsDoc) };

  const base = staticContent(locale);
  const dictionary = mergeContent(base.dictionary, delocalize(doc, locale));
  const altOr = (image: ImageWithAlt | undefined, fallback: string) => image?.alt || fallback;

  const storyImages = (doc.storyImages ?? [])
    .map((image, i) => ({ src: imageUrl(image, 720), alt: altOr(image, `HiFeed farmer field story ${i + 1}`) }))
    .filter((image): image is { src: string; alt: string } => !!image.src);

  const ogUrl = imageUrl(doc.ogImage, 1200, 630);
  // Ignore broken legacy Google Drive preview links in CMS if present; prefer self-hosted MP4/direct video
  const cmsPalatabilityVideo =
    doc.palatabilityVideoUrl && !doc.palatabilityVideoUrl.includes('drive.google.com')
      ? doc.palatabilityVideoUrl
      : DEFAULT_MEDIA.palatabilityVideoUrl;

  return {
    dictionary,
    media: {
      logo: imageUrl(doc.logo, 256) ?? DEFAULT_MEDIA.logo,
      heroVideoUrl: doc.heroVideoUrl || DEFAULT_MEDIA.heroVideoUrl,
      palatabilityImage: {
        src: imageUrl(doc.palatabilityImage, 1600) ?? DEFAULT_MEDIA.palatabilityImage.src,
        alt: altOr(doc.palatabilityImage, DEFAULT_MEDIA.palatabilityImage.alt),
      },
      palatabilityVideoUrl: cmsPalatabilityVideo,
      storyImages: storyImages.length > 0 ? storyImages : DEFAULT_MEDIA.storyImages,
      partnersImage: imageUrl(doc.partnersImage, 1200) ?? DEFAULT_MEDIA.partnersImage,
    },
    settings: mergeSettings(settingsDoc),
    seo: {
      ogImage: ogUrl
        ? { url: ogUrl, width: 1200, height: 630, alt: doc.ogImage?.alt }
        : DEFAULT_OG_IMAGE,
      keywords: doc.keywords?.length ? doc.keywords : LOCALIZED_KEYWORDS[locale],
      noIndex: doc.noIndex === true,
    },
    source: 'sanity',
  };
}

export async function getAffiliateUrl(slug: string): Promise<string | null> {
  if (!client) return null;
  try {
    return await client.fetch<string | null>(
      `*[_type == "affiliateLink" && slug.current == $slug && active != false][0].url`,
      { slug },
      { next: { tags: [SANITY_CACHE_TAG] } },
    );
  } catch (error) {
    console.error('[sanity] Failed to fetch affiliate link.', error);
    return null;
  }
}

export async function getCarbonData(): Promise<CarbonDataset> {
  if (!client) return DEFAULT_CARBON_DATA;
  try {
    const doc = await client.fetch<Record<string, unknown> | null>(
      `*[_type == "carbonAccounting" && _id == $id][0]`,
      { id: CARBON_ACCOUNTING_ID },
      { next: { tags: [SANITY_CACHE_TAG] } },
    );
    return carbonFromSanity(doc, DEFAULT_CARBON_DATA);
  } catch (error) {
    console.error('[sanity] Failed to fetch carbon accounting, using workbook data.', error);
    return DEFAULT_CARBON_DATA;
  }
}
