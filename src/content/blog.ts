import type { Locale } from '../i18n/dictionaries';

/**
 * Konten blog HiFeed (in-code, tanpa CMS).
 * Aturan konten: singkat & visual (maks 2-3 kalimat per paragraf), hanya klaim yang sudah ada di situs
 * (hemat biaya hingga 30%, metana turun 50%, siap saji tanpa ngarit, hemat 5 jam, adaptasi 3-7 hari,
 * karung 50 kg), tanpa membuka bahan baku / formula (rahasia dagang).
 */

export type BlogIcon =
  | 'clock'
  | 'wallet'
  | 'leaf'
  | 'truck'
  | 'scale'
  | 'heart'
  | 'shield'
  | 'milk'
  | 'sprout'
  | 'calendar'
  | 'trending-down'
  | 'handshake'
  | 'code'
  | 'server'
  | 'chart'
  | 'sparkles';

/** Section ids on the home page (`/<locale>#<anchor>`). */
export type HomeAnchor =
  | 'consultation'
  | 'products'
  | 'simulator'
  | 'highlights'
  | 'product-complete_pellet'
  | 'product-green_concentrate'
  | 'product-silage';

export type ProductId = 'complete_pellet' | 'green_concentrate' | 'silage';

export type BlogCta = {
  type: 'cta';
  placement: 'mid' | 'end';
  title: string;
  text: string;
  button: string;
  /** Internal target on the home page. */
  anchor?: HomeAnchor;
  /** External target (partner article only). Rendered with rel="noopener" (followed link). */
  externalHref?: string;
  /** Secondary action: link to the related product card, or a WhatsApp chat. */
  secondary?: 'product' | 'whatsapp';
};

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | {
      type: 'image';
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
      /** `product` = portrait product shot in a framed card. */
      layout?: 'wide' | 'product';
    }
  | { type: 'points'; items: Array<{ icon: BlogIcon; title: string; text: string }> }
  | { type: 'steps'; items: string[] }
  | { type: 'stat'; value: string; label: string; text: string }
  | BlogCta
  | { type: 'faq'; items: Array<{ q: string; a: string }> }
  | {
      type: 'brands';
      items: Array<{
        name: string;
        /** Absolute URL, or `home` for this site's own home page. */
        href: string | 'home';
        logo: string;
        logoWidth: number;
        logoHeight: number;
        text: string;
      }>;
    }
  | {
      type: 'outbound';
      title: string;
      text: string;
      links: Array<{ href: string; label: string }>;
    };

export interface BlogCopy {
  /** H1 */
  title: string;
  /** <title> (brand suffix included). */
  metaTitle: string;
  /** Meta description, max 160 chars, contains the primary keyword. */
  description: string;
  /** One-line excerpt for cards. */
  excerpt: string;
  tag: string;
  keyword: string;
  heroAlt: string;
  blocks: BlogBlock[];
}

export type BlogHero =
  | { kind: 'image'; src: string; width: number; height: number }
  | { kind: 'partner-lockup' };

export interface BlogPost {
  slug: string;
  /** Partner/backlink article: shown last, small, never on home/nav/footer/related. */
  partner?: boolean;
  datePublished: string;
  dateModified: string;
  product?: ProductId;
  hero: BlogHero;
  ogImage: { src: string; width: number; height: number };
  content: Record<Locale, BlogCopy>;
}

export const BLOG_UI: Record<
  Locale,
  {
    navLabel: string;
    indexTitle: string;
    indexMetaTitle: string;
    indexDescription: string;
    indexIntro: string;
    home: string;
    readTime: (minutes: number) => string;
    readArticle: string;
    partnerSection: string;
    partnerSectionNote: string;
    related: string;
    keyPoints: string;
    faqTitle: string;
    viewProduct: string;
    whatsapp: string;
    whatsappMessage: (title: string) => string;
    published: string;
    backToBlog: string;
    stepsTitle: string;
    lockupAlt: string;
  }
> = {
  id: {
    navLabel: 'Artikel',
    indexTitle: 'Artikel Pakan Sapi',
    indexMetaTitle: 'Artikel Pakan Sapi: Tips Pakan Lengkap, Silase & Hemat Biaya | HiFeed',
    indexDescription:
      'Artikel singkat seputar pakan sapi lengkap, pakan sapi potong dan perah, silase pakan ternak, serta pakan sapi rendah metana dari HiFeed.',
    indexIntro: 'Tips singkat dan praktis seputar pakan sapi potong, sapi perah, dan silase. Baca 2 menit, langsung bisa dipraktikkan.',
    home: 'Beranda',
    readTime: (m) => `${m} menit baca`,
    readArticle: 'Baca artikel',
    partnerSection: 'Mitra teknologi',
    partnerSectionNote: 'Tim di balik website dan platform digital HiFeed.',
    related: 'Artikel lainnya',
    keyPoints: 'Poin penting',
    faqTitle: 'Tanya jawab singkat',
    viewProduct: 'Lihat produk',
    whatsapp: 'Chat WhatsApp',
    whatsappMessage: (title) => `Halo Tim HiFeed, saya baru membaca artikel "${title}" dan ingin bertanya soal pakan.`,
    published: 'Terbit',
    backToBlog: 'Semua artikel',
    stepsTitle: 'Langkah',
    lockupAlt: 'Logo HiFeed dan logo Databyte Cloud',
  },
  en: {
    navLabel: 'Blog',
    indexTitle: 'Cattle Feed Blog',
    indexMetaTitle: 'Cattle Feed Blog: Complete Feed, Silage & Cost-Saving Tips | HiFeed',
    indexDescription:
      'Short reads on complete cattle feed pellets, beef and dairy cattle feed, fermented silage, and low-methane cattle feed from HiFeed.',
    indexIntro: 'Short, practical tips on beef cattle, dairy cattle, and silage feeding. Two-minute reads you can use right away.',
    home: 'Home',
    readTime: (m) => `${m} min read`,
    readArticle: 'Read article',
    partnerSection: 'Technology partner',
    partnerSectionNote: 'The team behind the HiFeed website and digital platform.',
    related: 'More articles',
    keyPoints: 'Key points',
    faqTitle: 'Quick Q&A',
    viewProduct: 'View product',
    whatsapp: 'Chat on WhatsApp',
    whatsappMessage: (title) => `Hello HiFeed Team, I just read "${title}" and have a question about feed.`,
    published: 'Published',
    backToBlog: 'All articles',
    stepsTitle: 'Steps',
    lockupAlt: 'HiFeed logo and Databyte Cloud logo',
  },
};

const PUBLISHED = '2026-12-27T08:00:00+07:00';

export const DATABYTE_URL = 'https://www.databyte.co.id';
export const DATABYTE_AI_URL = 'https://ai.databyte.co.id';

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'pakan-sapi-lengkap-complete-feed',
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    product: 'complete_pellet',
    hero: { kind: 'image', src: '/images/blog/pakan-sapi-lengkap.webp', width: 1344, height: 756 },
    ogImage: { src: '/images/blog/pakan-sapi-lengkap-og.jpg', width: 1200, height: 630 },
    content: {
      id: {
        title: 'Pakan Sapi Lengkap (Complete Feed): Praktis, Hemat, Tanpa Ngarit',
        metaTitle: 'Pakan Sapi Lengkap (Complete Feed Sapi) Tanpa Ngarit | HiFeed',
        description:
          'Kenali pakan sapi lengkap atau complete feed sapi: satu pelet siap saji, tanpa ngarit, hemat biaya hingga 30%. Plus cara beralih yang aman.',
        excerpt: 'Satu pelet siap saji untuk kebutuhan harian sapi. Ini cara kerjanya.',
        tag: 'Pakan Sapi',
        keyword: 'pakan sapi lengkap',
        heroAlt: 'Peternak menuang pelet pakan sapi lengkap ke palung beton, sapi Bali dan Ongole makan di kandang',
        blocks: [
          { type: 'p', text: 'Ngarit rumput setiap hari menyita tenaga dan waktu. Saat kemarau, hijauan makin susah dicari.' },
          {
            type: 'p',
            text: 'Pakan sapi lengkap (complete feed) menjawab masalah itu. Kebutuhan harian sapi dikemas dalam satu pelet siap saji.',
          },
          { type: 'h2', text: 'Apa itu pakan sapi lengkap?' },
          {
            type: 'p',
            text: 'Complete feed sapi adalah pakan yang sudah berisi serat hijauan, energi, dan mineral seimbang. Peternak cukup menuang pelet ke palung, tanpa racik tambahan.',
          },
          {
            type: 'points',
            items: [
              { icon: 'clock', title: 'Siap saji', text: 'Langsung tuang ke palung, tanpa ngarit dan racik.' },
              { icon: 'wallet', title: 'Hemat biaya', text: 'Target hemat biaya pakan hingga 30%.' },
              { icon: 'leaf', title: 'Metana turun', text: 'Emisi metana turun 50%.' },
              { icon: 'truck', title: 'Pasokan stabil', text: 'Karung 50 kg, stok siap kirim sepanjang tahun.' },
            ],
          },
          {
            type: 'image',
            src: '/cettle-feed-pellets.jpg',
            alt: 'Pelet HiFeed di tangan peternak, sapi makan di palung, dan karung 50 kg KOPT 1-1',
            width: 960,
            height: 540,
            caption: 'Foto lapangan: pelet HiFeed, palung kandang, dan karung 50 kg.',
          },
          {
            type: 'cta',
            placement: 'mid',
            title: 'Mau coba dulu di kandang sendiri?',
            text: 'Pesan sample Complete Feed Pellet KOPT 1-1. Tim kami bantu atur takarannya.',
            button: 'Pesan Sample',
            anchor: 'consultation',
            secondary: 'product',
          },
          { type: 'h2', text: 'Cara beralih ke complete feed' },
          {
            type: 'steps',
            items: [
              'Campur pelet sedikit demi sedikit dengan pakan lama.',
              'Naikkan porsi pelet bertahap selama 3 sampai 7 hari.',
              'Setelah sapi terbiasa, berikan pelet penuh sesuai takaran harian.',
              'Pastikan air minum bersih selalu tersedia.',
            ],
          },
          {
            type: 'stat',
            value: '5 jam',
            label: 'kerja kandang dihemat setiap hari',
            text: 'Pengalaman Pak Karim, peternak sapi di Jawa Barat, setelah beralih ke pelet HiFeed.',
          },
          { type: 'h2', text: 'Cocok untuk siapa?' },
          {
            type: 'p',
            text: 'Pakan sapi lengkap cocok untuk peternak mandiri, koperasi, hingga feedlot. Bisa untuk sapi potong maupun sapi perah.',
          },
          {
            type: 'p',
            text: 'Bagi peternak dengan lahan hijauan terbatas, complete feed membantu menjaga asupan harian tetap konsisten.',
          },
          {
            type: 'faq',
            items: [
              {
                q: 'Apakah masih perlu ngarit rumput?',
                a: 'Tidak perlu. KOPT 1-1 sudah berisi serat hijauan, energi, dan mineral seimbang dalam satu pelet.',
              },
              { q: 'Berapa lama sapi beradaptasi?', a: 'Umumnya 3 sampai 7 hari dengan pencampuran bertahap bersama pakan lama.' },
            ],
          },
          {
            type: 'cta',
            placement: 'end',
            title: 'Siap kurangi kerja harian di kandang?',
            text: 'Ceritakan kebutuhan pakan Anda. Respon cepat via WhatsApp.',
            button: 'Pesan Sample',
            anchor: 'consultation',
            secondary: 'whatsapp',
          },
        ],
      },
      en: {
        title: 'Complete Cattle Feed Pellets: Ready to Serve, No Forage Cutting',
        metaTitle: 'Complete Cattle Feed Pellets, Ready to Serve | HiFeed',
        description:
          'What complete cattle feed pellets are, why they cut feed costs up to 30% and skip daily forage cutting, and how to switch your herd safely.',
        excerpt: 'One ready-to-serve pellet for your herd’s daily needs. Here is how it works.',
        tag: 'Cattle Feed',
        keyword: 'complete cattle feed pellets',
        heroAlt: 'Farmer pouring complete feed pellets into a concrete trough while Bali and Ongole cattle eat',
        blocks: [
          { type: 'p', text: 'Cutting forage every day takes hours of hard work. In the dry season, good forage is even harder to find.' },
          { type: 'p', text: 'Complete feed solves this. Your herd’s daily needs come in one ready-to-serve pellet.' },
          { type: 'h2', text: 'What is complete cattle feed?' },
          {
            type: 'p',
            text: 'Complete feed already contains forage fiber, energy, and balanced minerals. Just pour the pellets into the trough, no extra mixing.',
          },
          {
            type: 'points',
            items: [
              { icon: 'clock', title: 'Ready to serve', text: 'Pour straight into the trough.' },
              { icon: 'wallet', title: 'Lower cost', text: 'Target feed savings of up to 30%.' },
              { icon: 'leaf', title: 'Less methane', text: 'Methane emissions down 50%.' },
              { icon: 'truck', title: 'Stable supply', text: '50 kg sacks, in stock all year.' },
            ],
          },
          {
            type: 'image',
            src: '/cettle-feed-pellets.jpg',
            alt: 'HiFeed pellets in a farmer’s hand, cattle eating at the trough, and a 50 kg KOPT 1-1 sack',
            width: 960,
            height: 540,
            caption: 'Field photos: HiFeed pellets, the trough, and a 50 kg sack.',
          },
          {
            type: 'cta',
            placement: 'mid',
            title: 'Want to try it on your farm first?',
            text: 'Order a Complete Feed Pellet KOPT 1-1 sample. We help you set the right ration.',
            button: 'Order Sample',
            anchor: 'consultation',
            secondary: 'product',
          },
          { type: 'h2', text: 'How to switch' },
          {
            type: 'steps',
            items: [
              'Mix a small amount of pellets into the old feed.',
              'Increase the pellet share gradually over 3 to 7 days.',
              'Once the herd is used to it, feed pellets fully at the daily ration.',
              'Always provide clean drinking water.',
            ],
          },
          {
            type: 'stat',
            value: '5 hrs',
            label: 'of farm work saved every day',
            text: 'As shared by Pak Karim, a cattle farmer in West Java, after switching to HiFeed pellets.',
          },
          {
            type: 'faq',
            items: [
              { q: 'Do I still need to cut forage?', a: 'No. KOPT 1-1 already contains forage fiber, energy, and balanced minerals in one pellet.' },
              { q: 'How long does adaptation take?', a: 'Usually 3 to 7 days of gradual mixing with the old feed.' },
            ],
          },
          {
            type: 'cta',
            placement: 'end',
            title: 'Ready to lighten your daily farm work?',
            text: 'Tell us about your herd. Fast reply via WhatsApp.',
            button: 'Order Sample',
            anchor: 'consultation',
            secondary: 'whatsapp',
          },
        ],
      },
    },
  },
  {
    slug: 'pakan-sapi-potong-penggemukan-hemat-biaya',
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    product: 'green_concentrate',
    hero: { kind: 'image', src: '/images/blog/pakan-sapi-potong.webp', width: 1344, height: 756 },
    ogImage: { src: '/images/blog/pakan-sapi-potong-og.jpg', width: 1200, height: 630 },
    content: {
      id: {
        title: 'Pakan Sapi Potong untuk Penggemukan yang Hemat Biaya',
        metaTitle: 'Pakan Sapi Potong & Penggemukan Sapi Hemat Biaya | HiFeed',
        description:
          'Tips pakan sapi potong untuk penggemukan sapi modern: bobot naik stabil, pakan sapi hemat biaya hingga 30%, dan kerja kandang lebih ringan.',
        excerpt: 'Kunci penggemukan sapi: nutrisi seimbang, jadwal konsisten, biaya terkontrol.',
        tag: 'Sapi Potong',
        keyword: 'pakan sapi potong',
        heroAlt: 'Sapi potong Simental dan Ongole makan pelet di kandang penggemukan beratap seng di Jawa Barat',
        blocks: [
          { type: 'p', text: 'Dalam usaha penggemukan sapi, pakan adalah biaya terbesar. Salah atur sedikit, margin langsung tergerus.' },
          {
            type: 'p',
            text: 'Kabar baiknya, pakan sapi potong yang tepat bisa menekan biaya sekaligus menjaga pertumbuhan tetap stabil.',
          },
          { type: 'h2', text: '4 kunci pakan penggemukan sapi' },
          {
            type: 'points',
            items: [
              { icon: 'scale', title: 'Nutrisi seimbang', text: 'Energi dan protein cukup untuk pertambahan bobot.' },
              { icon: 'clock', title: 'Jadwal konsisten', text: 'Jam makan yang sama setiap hari.' },
              { icon: 'heart', title: 'Disukai ternak', text: 'Pakan lahap dimakan, sisa di palung sedikit.' },
              { icon: 'wallet', title: 'Biaya terkontrol', text: 'Takaran jelas, modal mudah dihitung.' },
            ],
          },
          {
            type: 'image',
            src: '/images/palatability-poster.webp',
            alt: 'Sapi potong lahap makan pelet pakan HiFeed di palung kandang',
            width: 1600,
            height: 893,
            caption: 'Sapi potong makan pelet HiFeed dengan lahap.',
          },
          {
            type: 'stat',
            value: '30%',
            label: 'target hemat biaya pakan',
            text: 'Pakan HiFeed siap saji, tanpa suplemen tambahan.',
          },
          {
            type: 'cta',
            placement: 'mid',
            title: 'Hitung dulu potensi hematnya',
            text: 'Geser jumlah sapi dan biaya pakan harian di kalkulator hemat HiFeed.',
            button: 'Buka Kalkulator',
            anchor: 'simulator',
            secondary: 'product',
          },
          { type: 'h2', text: 'Pilih pakan sesuai kebutuhan' },
          {
            type: 'p',
            text: 'Untuk pakan harian lengkap, Complete Feed Pellet KOPT 1-1 bisa langsung menggantikan ngarit dan racik.',
          },
          {
            type: 'p',
            text: 'Butuh dorongan di fase penggemukan? Green Concentrate Pellet padat protein dan energi untuk efisiensi bobot tinggi.',
          },
          { type: 'h2', text: 'Tips hemat di kandang penggemukan' },
          {
            type: 'steps',
            items: [
              'Catat biaya pakan per ekor per hari sebagai patokan.',
              'Beralih ke pelet secara bertahap selama 3 sampai 7 hari.',
              'Kurangi pakan terbuang dengan takaran yang pas.',
              'Pesan rutin karung 50 kg agar stok tidak putus.',
            ],
          },
          {
            type: 'faq',
            items: [
              {
                q: 'Apakah HiFeed melayani feedlot?',
                a: 'Ya. Kami melayani pengiriman rutin karung 50 kg untuk peternak mandiri, koperasi, hingga feedlot komersial.',
              },
              {
                q: 'Berapa kebutuhan pakan per ekor?',
                a: 'Kalkulator kami memakai rata-rata 3 kg/ekor/hari sebagai estimasi awal. Takaran pastinya bisa dikonsultasikan dengan tim kami.',
              },
            ],
          },
          {
            type: 'cta',
            placement: 'end',
            title: 'Margin penggemukan lebih sehat dimulai dari pakan',
            text: 'Pesan sample dan konsultasikan takaran untuk kandang Anda.',
            button: 'Pesan Sample',
            anchor: 'consultation',
            secondary: 'whatsapp',
          },
        ],
      },
      en: {
        title: 'Beef Cattle Fattening Feed That Keeps Costs Down',
        metaTitle: 'Beef Cattle Fattening Feed, Lower Cost | HiFeed',
        description:
          'Beef cattle fattening feed tips: steady weight gain, feed costs down up to 30%, and lighter daily farm work with ready-to-serve pellets.',
        excerpt: 'Fattening basics: balanced nutrition, a steady schedule, controlled cost.',
        tag: 'Beef Cattle',
        keyword: 'beef cattle fattening feed',
        heroAlt: 'Simmental and Ongole beef cattle eating pellets in a covered fattening pen in West Java',
        blocks: [
          { type: 'p', text: 'In beef fattening, feed is the biggest cost. A small mistake quickly eats into your margin.' },
          { type: 'p', text: 'The right beef cattle feed lowers cost while keeping growth steady.' },
          { type: 'h2', text: '4 keys to fattening feed' },
          {
            type: 'points',
            items: [
              { icon: 'scale', title: 'Balanced nutrition', text: 'Enough energy and protein for weight gain.' },
              { icon: 'clock', title: 'Steady schedule', text: 'Same feeding times every day.' },
              { icon: 'heart', title: 'Highly palatable', text: 'Eaten eagerly, little left in the trough.' },
              { icon: 'wallet', title: 'Controlled cost', text: 'Clear rations, easy budgeting.' },
            ],
          },
          {
            type: 'image',
            src: '/images/palatability-poster.webp',
            alt: 'Beef cattle eagerly eating HiFeed pellets at the trough',
            width: 1600,
            height: 893,
            caption: 'Beef cattle eating HiFeed pellets.',
          },
          { type: 'stat', value: '30%', label: 'target feed cost savings', text: 'Ready-to-serve HiFeed, no extra supplements.' },
          {
            type: 'cta',
            placement: 'mid',
            title: 'Estimate your savings first',
            text: 'Slide your herd size and daily feed cost in the HiFeed calculator.',
            button: 'Open Calculator',
            anchor: 'simulator',
            secondary: 'product',
          },
          { type: 'h2', text: 'Pick the right feed' },
          {
            type: 'p',
            text: 'Complete Feed Pellet KOPT 1-1 replaces daily forage cutting and mixing. Green Concentrate Pellet is dense in protein and energy for high weight efficiency.',
          },
          {
            type: 'steps',
            items: [
              'Record feed cost per head per day as your baseline.',
              'Switch to pellets gradually over 3 to 7 days.',
              'Cut waste with the right ration.',
              'Schedule regular 50 kg sack deliveries.',
            ],
          },
          {
            type: 'faq',
            items: [
              { q: 'Do you supply feedlots?', a: 'Yes. We deliver 50 kg sacks routinely to independent farms, cooperatives, and commercial feedlots.' },
              { q: 'How much feed per head?', a: 'Our calculator uses an average of 3 kg/head/day as a first estimate. Our team can help fine-tune it.' },
            ],
          },
          {
            type: 'cta',
            placement: 'end',
            title: 'Healthier fattening margins start with feed',
            text: 'Order a sample and get ration advice for your farm.',
            button: 'Order Sample',
            anchor: 'consultation',
            secondary: 'whatsapp',
          },
        ],
      },
    },
  },
  {
    slug: 'pakan-sapi-perah',
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    product: 'green_concentrate',
    hero: { kind: 'image', src: '/images/blog/pakan-sapi-perah.webp', width: 1344, height: 756 },
    ogImage: { src: '/images/blog/pakan-sapi-perah-og.jpg', width: 1200, height: 630 },
    content: {
      id: {
        title: 'Pakan Sapi Perah: Asupan Stabil untuk Kandang Susu',
        metaTitle: 'Pakan Sapi Perah: Nutrisi Stabil & Praktis | HiFeed',
        description:
          'Panduan singkat pakan sapi perah: kebutuhan serat, energi, protein, dan mineral, plus kombinasi pelet dan silase yang praktis tanpa ngarit.',
        excerpt: 'Sapi perah butuh asupan konsisten. Ini cara praktis menjaganya.',
        tag: 'Sapi Perah',
        keyword: 'pakan sapi perah',
        heroAlt: 'Sapi perah Friesian Holstein makan di kandang dataran tinggi Lembang dengan milk can di depan',
        blocks: [
          {
            type: 'p',
            text: 'Sapi perah butuh asupan yang konsisten setiap hari. Pakan yang sering berubah bisa membuat sapi tidak nyaman.',
          },
          { type: 'p', text: 'Karena itu, banyak peternak sapi perah mulai beralih ke pakan siap saji dengan takaran yang jelas.' },
          { type: 'h2', text: 'Yang dibutuhkan sapi perah' },
          {
            type: 'points',
            items: [
              { icon: 'leaf', title: 'Serat cukup', text: 'Menjaga kerja rumen tetap baik.' },
              { icon: 'sprout', title: 'Energi & protein', text: 'Bekal untuk aktivitas dan produksi harian.' },
              { icon: 'shield', title: 'Mineral seimbang', text: 'Mendukung kondisi tubuh sapi.' },
              { icon: 'milk', title: 'Asupan konsisten', text: 'Rasa dan takaran sama setiap hari.' },
            ],
          },
          {
            type: 'image',
            src: '/images/prod-green-concentrate.webp',
            alt: 'Karung 50 kg HiFeed Green Concentrate Pellet dengan pelet padat',
            width: 960,
            height: 1286,
            caption: 'Green Concentrate Pellet: padat protein dan energi untuk penggemukan dan susu.',
            layout: 'product',
          },
          {
            type: 'cta',
            placement: 'mid',
            title: 'Konsultasi pakan sapi perah',
            text: 'Ceritakan jumlah sapi dan pakan harian Anda. Kami bantu pilih produk yang pas.',
            button: 'Pesan Sample',
            anchor: 'consultation',
            secondary: 'product',
          },
          { type: 'h2', text: 'Kombinasi praktis untuk kandang perah' },
          {
            type: 'p',
            text: 'Complete Feed Pellet KOPT 1-1 bisa menjadi pakan harian lengkap tanpa ngarit. Green Concentrate menambah protein dan energi saat dibutuhkan.',
          },
          {
            type: 'p',
            text: 'Saat hijauan sulit di musim kemarau, Fermented Silage HiFeed membantu menjaga stok hijauan tetap stabil.',
          },
          {
            type: 'stat',
            value: '3-7 hari',
            label: 'masa adaptasi pakan baru',
            text: 'Campurkan bertahap dengan pakan lama sampai sapi beralih penuh.',
          },
          { type: 'h2', text: 'Tips menjaga kenyamanan sapi perah' },
          {
            type: 'steps',
            items: [
              'Beri pakan di jam yang sama setiap hari.',
              'Sediakan air minum bersih tanpa batas.',
              'Ganti pakan secara bertahap, jangan mendadak.',
              'Bersihkan palung dari sisa pakan lama.',
            ],
          },
          {
            type: 'faq',
            items: [
              {
                q: 'Apakah pelet HiFeed bisa untuk sapi perah?',
                a: 'Bisa. Complete Feed Pellet dan Green Concentrate dirancang untuk sapi potong maupun sapi perah.',
              },
              {
                q: 'Apakah tersedia pengiriman rutin untuk koperasi susu?',
                a: 'Ya. Kami melayani pengiriman rutin karung 50 kg untuk peternak mandiri dan koperasi.',
              },
            ],
          },
          {
            type: 'cta',
            placement: 'end',
            title: 'Kandang perah lebih praktis, tanpa ngarit',
            text: 'Pesan sample dan diskusikan kebutuhan kandang Anda via WhatsApp.',
            button: 'Pesan Sample',
            anchor: 'consultation',
            secondary: 'whatsapp',
          },
        ],
      },
      en: {
        title: 'Dairy Cattle Feed: Consistent Intake for Your Milking Herd',
        metaTitle: 'Dairy Cattle Feed: Consistent & Practical | HiFeed',
        description:
          'A quick guide to dairy cattle feed: fiber, energy, protein, and minerals, plus a practical pellet and silage combo with no daily forage cutting.',
        excerpt: 'Dairy cows need consistent intake. Here is a practical way to keep it.',
        tag: 'Dairy Cattle',
        keyword: 'dairy cattle feed',
        heroAlt: 'Friesian Holstein dairy cows eating in a Lembang highland barn with a milk can in front',
        blocks: [
          { type: 'p', text: 'Dairy cows need consistent intake every day. Frequent feed changes can make them uncomfortable.' },
          { type: 'p', text: 'That is why many dairy farmers are moving to ready-to-serve feed with clear rations.' },
          { type: 'h2', text: 'What dairy cows need' },
          {
            type: 'points',
            items: [
              { icon: 'leaf', title: 'Enough fiber', text: 'Keeps the rumen working well.' },
              { icon: 'sprout', title: 'Energy & protein', text: 'Fuel for daily activity and output.' },
              { icon: 'shield', title: 'Balanced minerals', text: 'Supports body condition.' },
              { icon: 'milk', title: 'Consistent intake', text: 'Same taste and ration every day.' },
            ],
          },
          {
            type: 'image',
            src: '/images/prod-green-concentrate.webp',
            alt: 'HiFeed Green Concentrate Pellet 50 kg sack with dense pellets',
            width: 960,
            height: 1286,
            caption: 'Green Concentrate Pellet: dense protein and energy for fattening and milk.',
            layout: 'product',
          },
          {
            type: 'cta',
            placement: 'mid',
            title: 'Talk to us about dairy feed',
            text: 'Share your herd size and daily feed. We help you pick the right product.',
            button: 'Order Sample',
            anchor: 'consultation',
            secondary: 'product',
          },
          { type: 'h2', text: 'A practical combo' },
          {
            type: 'p',
            text: 'Complete Feed Pellet KOPT 1-1 works as a full daily ration. Green Concentrate adds protein and energy, and Fermented Silage keeps forage stock stable in the dry season.',
          },
          { type: 'stat', value: '3-7 days', label: 'to adapt to new feed', text: 'Mix gradually with the old feed until fully switched.' },
          {
            type: 'faq',
            items: [
              { q: 'Can HiFeed pellets be used for dairy cows?', a: 'Yes. Complete Feed Pellet and Green Concentrate are made for both beef and dairy cattle.' },
              { q: 'Do you deliver to dairy cooperatives?', a: 'Yes. We deliver 50 kg sacks routinely to farms and cooperatives.' },
            ],
          },
          {
            type: 'cta',
            placement: 'end',
            title: 'A simpler dairy barn, no forage cutting',
            text: 'Order a sample and discuss your needs on WhatsApp.',
            button: 'Order Sample',
            anchor: 'consultation',
            secondary: 'whatsapp',
          },
        ],
      },
    },
  },
  {
    slug: 'silase-pakan-ternak',
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    product: 'silage',
    hero: { kind: 'image', src: '/images/blog/silase-pakan-ternak.webp', width: 1344, height: 756 },
    ogImage: { src: '/images/blog/silase-pakan-ternak-og.jpg', width: 1200, height: 630 },
    content: {
      id: {
        title: 'Silase Pakan Ternak: Stok Hijauan Aman Sepanjang Musim',
        metaTitle: 'Silase Pakan Ternak: Stok Hijauan Aman Saat Kemarau | HiFeed',
        description:
          'Apa itu silase pakan ternak, kenapa awet lintas musim, dan tips menyimpan serta memberikannya ke sapi agar stok hijauan aman saat kemarau.',
        excerpt: 'Hijauan fermentasi yang awet, jadi andalan saat musim kemarau.',
        tag: 'Silase',
        keyword: 'silase pakan ternak',
        heroAlt: 'Tangan bersarung menyendok silase hijauan fermentasi dari drum biru, sapi di latar belakang',
        blocks: [
          { type: 'p', text: 'Musim kemarau sering bikin peternak pusing. Rumput mengering, harga hijauan naik, sapi kurang makan.' },
          {
            type: 'p',
            text: 'Silase pakan ternak bisa jadi jalan keluarnya. Hijauan difermentasi agar awet dan tetap bisa diberikan saat musim sulit.',
          },
          { type: 'h2', text: 'Apa itu silase?' },
          {
            type: 'p',
            text: 'Silase adalah hijauan cacah yang difermentasi dalam kondisi tertutup rapat. Hasilnya pakan hijauan yang lebih awet dan mudah disimpan.',
          },
          {
            type: 'points',
            items: [
              { icon: 'calendar', title: 'Awet lintas musim', text: 'Stok hijauan tetap ada saat kemarau.' },
              { icon: 'shield', title: 'Fermentasi higienis', text: 'Diproses bersih dan terkontrol.' },
              { icon: 'clock', title: 'Tanpa ngarit', text: 'Tidak perlu mencari rumput setiap hari.' },
              { icon: 'truck', title: 'Pasokan stabil', text: 'Stok siap kirim sepanjang tahun.' },
            ],
          },
          {
            type: 'image',
            src: '/images/prod-silage.webp',
            alt: 'Kemasan HiFeed Fermented Silage dengan cacahan silase hijauan segar',
            width: 960,
            height: 1286,
            caption: 'HiFeed Fermented Silage: stok hijauan stabil.',
            layout: 'product',
          },
          {
            type: 'cta',
            placement: 'mid',
            title: 'Butuh stok hijauan yang stabil?',
            text: 'Pesan sample Fermented Silage HiFeed dan lihat respons sapi Anda.',
            button: 'Pesan Sample',
            anchor: 'consultation',
            secondary: 'product',
          },
          { type: 'h2', text: 'Tips menyimpan dan memberikan silase' },
          {
            type: 'steps',
            items: [
              'Simpan kemasan di tempat teduh dan kering.',
              'Tutup rapat kembali setelah dibuka.',
              'Berikan bertahap bersama pakan lama di awal.',
              'Padukan dengan pelet HiFeed untuk nutrisi yang lebih lengkap.',
            ],
          },
          {
            type: 'stat',
            value: 'Sepanjang tahun',
            label: 'stok silase siap kirim',
            text: 'Peternak tidak lagi bergantung pada musim untuk hijauan.',
          },
          {
            type: 'faq',
            items: [
              {
                q: 'Apa beda silase dan rumput segar?',
                a: 'Silase adalah hijauan yang sudah difermentasi, sehingga lebih awet dan bisa disimpan untuk musim kemarau.',
              },
              { q: 'Apakah silase bisa dipadukan dengan pelet?', a: 'Bisa. Silase dan pelet HiFeed saling melengkapi sesuai kebutuhan kandang.' },
            ],
          },
          {
            type: 'cta',
            placement: 'end',
            title: 'Kemarau tidak perlu bikin pusing',
            text: 'Amankan stok hijauan kandang Anda. Respon cepat via WhatsApp.',
            button: 'Pesan Sample',
            anchor: 'consultation',
            secondary: 'whatsapp',
          },
        ],
      },
      en: {
        title: 'Fermented Cattle Silage: Forage Stock for Every Season',
        metaTitle: 'Fermented Cattle Silage for the Dry Season | HiFeed',
        description:
          'What fermented cattle silage is, why it keeps across seasons, and simple tips to store and feed it so your forage stock stays safe in the dry season.',
        excerpt: 'Long-lasting fermented forage, your backup for the dry season.',
        tag: 'Silage',
        keyword: 'fermented cattle silage',
        heroAlt: 'Gloved hands scooping fermented green silage from a blue drum with cattle in the background',
        blocks: [
          { type: 'p', text: 'The dry season is tough. Grass dries up, forage prices rise, and cattle eat less.' },
          { type: 'p', text: 'Silage helps. Forage is fermented so it keeps and can be fed when times are hard.' },
          { type: 'h2', text: 'What is silage?' },
          { type: 'p', text: 'Silage is chopped forage fermented in sealed conditions. The result keeps longer and is easy to store.' },
          {
            type: 'points',
            items: [
              { icon: 'calendar', title: 'Keeps across seasons', text: 'Forage on hand in the dry season.' },
              { icon: 'shield', title: 'Hygienic fermentation', text: 'Clean, controlled processing.' },
              { icon: 'clock', title: 'No forage cutting', text: 'No daily grass hunting.' },
              { icon: 'truck', title: 'Stable supply', text: 'In stock all year.' },
            ],
          },
          {
            type: 'image',
            src: '/images/prod-silage.webp',
            alt: 'HiFeed Fermented Silage pack with fresh chopped silage',
            width: 960,
            height: 1286,
            caption: 'HiFeed Fermented Silage: stable forage stock.',
            layout: 'product',
          },
          {
            type: 'cta',
            placement: 'mid',
            title: 'Need a stable forage stock?',
            text: 'Order a HiFeed Fermented Silage sample and watch your herd’s response.',
            button: 'Order Sample',
            anchor: 'consultation',
            secondary: 'product',
          },
          {
            type: 'steps',
            items: [
              'Store packs in a shaded, dry place.',
              'Reseal tightly after opening.',
              'Introduce gradually alongside the old feed.',
              'Pair with HiFeed pellets for more complete nutrition.',
            ],
          },
          { type: 'stat', value: 'All year', label: 'silage in stock, ready to ship', text: 'No more depending on the season for forage.' },
          {
            type: 'faq',
            items: [
              { q: 'How is silage different from fresh grass?', a: 'Silage is fermented forage, so it keeps longer and can be stored for the dry season.' },
              { q: 'Can silage be paired with pellets?', a: 'Yes. Silage and HiFeed pellets complement each other.' },
            ],
          },
          {
            type: 'cta',
            placement: 'end',
            title: 'The dry season, handled',
            text: 'Secure your forage stock. Fast reply via WhatsApp.',
            button: 'Order Sample',
            anchor: 'consultation',
            secondary: 'whatsapp',
          },
        ],
      },
    },
  },
  {
    slug: 'pakan-sapi-rendah-metana',
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    product: 'complete_pellet',
    hero: { kind: 'image', src: '/images/blog/pakan-sapi-rendah-metana.webp', width: 1344, height: 756 },
    ogImage: { src: '/images/blog/pakan-sapi-rendah-metana-og.jpg', width: 1200, height: 630 },
    content: {
      id: {
        title: 'Pakan Sapi Rendah Metana: Kandang Untung, Emisi Turun',
        metaTitle: 'Pakan Sapi Rendah Metana untuk Peternakan Modern | HiFeed',
        description:
          'Kenapa pakan sapi rendah metana penting: pencernaan rumen lebih efisien, emisi metana turun 50%, dan biaya pakan tetap hemat hingga 30%.',
        excerpt: 'Emisi metana turun 50% tanpa mengorbankan efisiensi kandang.',
        tag: 'Rendah Emisi',
        keyword: 'pakan sapi rendah metana',
        heroAlt: 'Sapi merumput di padang hijau tropis dekat kandang modern beratap panel surya',
        blocks: [
          { type: 'p', text: 'Sapi menghasilkan gas metana dari proses pencernaan di rumen. Gas ini termasuk gas rumah kaca.' },
          {
            type: 'p',
            text: 'Kabar baiknya, pakan yang tepat membuat pencernaan rumen lebih efisien. Emisi turun, kandang tetap produktif.',
          },
          {
            type: 'stat',
            value: '50%',
            label: 'emisi metana turun',
            text: 'Pencernaan rumen lebih efisien dengan pakan HiFeed.',
          },
          { type: 'h2', text: 'Kenapa metana penting untuk peternak?' },
          {
            type: 'points',
            items: [
              { icon: 'leaf', title: 'Lebih ramah lingkungan', text: 'Jejak emisi peternakan ikut berkurang.' },
              { icon: 'trending-down', title: 'Rumen lebih efisien', text: 'Pencernaan pakan berjalan lebih baik.' },
              { icon: 'handshake', title: 'Peluang kemitraan', text: 'Rantai pasok rendah emisi makin dicari.' },
              { icon: 'wallet', title: 'Tetap hemat', text: 'Target hemat biaya pakan hingga 30%.' },
            ],
          },
          {
            type: 'image',
            src: '/hifeed-cettle.jpg',
            alt: 'Ilustrasi HiFeed: peternak dan peneliti di peternakan sapi rendah emisi',
            width: 960,
            height: 540,
            caption: 'HiFeed: teknologi pakan untuk peternakan sapi rendah emisi.',
          },
          {
            type: 'cta',
            placement: 'mid',
            title: 'Ingin kandang lebih hemat dan rendah emisi?',
            text: 'Mulai dari Complete Feed Pellet KOPT 1-1 yang siap saji.',
            button: 'Pesan Sample',
            anchor: 'consultation',
            secondary: 'product',
          },
          { type: 'h2', text: 'Langkah sederhana menuju kandang rendah emisi' },
          {
            type: 'steps',
            items: [
              'Mulai dari pakan lengkap yang seimbang.',
              'Kurangi pakan terbuang dengan takaran yang pas.',
              'Jaga kebersihan kandang dan palung.',
              'Catat hasil harian untuk melihat perubahan.',
            ],
          },
          {
            type: 'p',
            text: 'Untuk koperasi, feedlot, atau perusahaan yang membangun rantai pasok rendah emisi, HiFeed juga membuka kolaborasi.',
          },
          {
            type: 'faq',
            items: [
              {
                q: 'Apakah HiFeed menerima kerja sama rantai pasok rendah emisi?',
                a: 'Ya. Pilih tab Kolaborasi & Mitra di formulir kontak, tim kami akan menghubungi Anda.',
              },
              {
                q: 'Produk mana yang cocok untuk memulai?',
                a: 'Complete Feed Pellet KOPT 1-1 adalah titik awal yang praktis karena siap saji dan tanpa ngarit.',
              },
            ],
          },
          {
            type: 'cta',
            placement: 'end',
            title: 'Untung kandang, emisi turun',
            text: 'Pesan sample atau ajukan kolaborasi. Respon cepat via WhatsApp.',
            button: 'Pesan Sample',
            anchor: 'consultation',
            secondary: 'whatsapp',
          },
        ],
      },
      en: {
        title: 'Low-Methane Cattle Feed: Better Margins, Lower Emissions',
        metaTitle: 'Low-Methane Cattle Feed for Modern Farms | HiFeed',
        description:
          'Why low-methane cattle feed matters: more efficient rumen digestion, methane down 50%, and feed costs still down up to 30% with HiFeed.',
        excerpt: 'Methane down 50% without giving up farm efficiency.',
        tag: 'Low Emission',
        keyword: 'low-methane cattle feed',
        heroAlt: 'Cattle grazing on lush tropical pasture near a modern barn with solar panels',
        blocks: [
          { type: 'p', text: 'Cattle produce methane during digestion in the rumen. Methane is a greenhouse gas.' },
          { type: 'p', text: 'The right feed makes rumen digestion more efficient. Emissions drop, the farm stays productive.' },
          { type: 'stat', value: '50%', label: 'lower methane emissions', text: 'More efficient rumen digestion with HiFeed.' },
          { type: 'h2', text: 'Why methane matters' },
          {
            type: 'points',
            items: [
              { icon: 'leaf', title: 'Greener farming', text: 'A smaller emissions footprint.' },
              { icon: 'trending-down', title: 'Efficient rumen', text: 'Better feed digestion.' },
              { icon: 'handshake', title: 'Partnerships', text: 'Low-emission supply chains are in demand.' },
              { icon: 'wallet', title: 'Still saving', text: 'Target feed savings of up to 30%.' },
            ],
          },
          {
            type: 'image',
            src: '/hifeed-cettle.jpg',
            alt: 'HiFeed illustration: a farmer and a researcher on a low-emission cattle farm',
            width: 960,
            height: 540,
            caption: 'HiFeed: feed technology for low-emission cattle farms.',
          },
          {
            type: 'cta',
            placement: 'mid',
            title: 'Want a leaner, lower-emission farm?',
            text: 'Start with ready-to-serve Complete Feed Pellet KOPT 1-1.',
            button: 'Order Sample',
            anchor: 'consultation',
            secondary: 'product',
          },
          {
            type: 'steps',
            items: [
              'Start with a balanced complete feed.',
              'Cut waste with the right ration.',
              'Keep pens and troughs clean.',
              'Track daily results to see the change.',
            ],
          },
          {
            type: 'faq',
            items: [
              { q: 'Do you partner on low-emission supply chains?', a: 'Yes. Choose Partner & Collaborate in the contact form and our team will reach out.' },
              { q: 'Which product should I start with?', a: 'Complete Feed Pellet KOPT 1-1 is a practical start: ready to serve, no forage cutting.' },
            ],
          },
          {
            type: 'cta',
            placement: 'end',
            title: 'Better margins, lower emissions',
            text: 'Order a sample or propose a partnership. Fast reply via WhatsApp.',
            button: 'Order Sample',
            anchor: 'consultation',
            secondary: 'whatsapp',
          },
        ],
      },
    },
  },
  // Partner article: ALWAYS keep last. Low visibility (blog index "Mitra teknologi" section only), fully indexable.
  {
    slug: 'partner-teknologi-databyte-cloud',
    partner: true,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    hero: { kind: 'partner-lockup' },
    ogImage: { src: '/images/blog/partner-teknologi-databyte-cloud-og.jpg', width: 1200, height: 630 },
    content: {
      id: {
        title: 'Databyte Cloud, Partner Teknologi di Balik Website HiFeed',
        metaTitle: 'Databyte Cloud: Partner Teknologi Cloud & Data HiFeed',
        description:
          'Kenalan dengan Databyte Cloud dari PT Databyte Solusi Indonesia, partner teknologi yang membangun dan mengelola website serta platform digital HiFeed.',
        excerpt: 'Tim teknologi yang membangun dan menjalankan platform digital HiFeed.',
        tag: 'Mitra Teknologi',
        keyword: 'Databyte Cloud partner teknologi',
        heroAlt: 'Logo HiFeed dan logo Databyte Cloud',
        blocks: [
          {
            type: 'p',
            text: 'Di balik hifeed.co ada tim teknologi yang menjaga website tetap cepat, aman, dan mudah dibuka peternak dari HP.',
          },
          { type: 'p', text: 'Tim itu adalah Databyte Cloud, layanan dari PT Databyte Solusi Indonesia (Databyte Solution Indonesia).' },
          { type: 'h2', text: 'Apa yang dikerjakan Databyte Cloud?' },
          {
            type: 'points',
            items: [
              { icon: 'code', title: 'Pengembangan web', text: 'Membangun website dan platform digital HiFeed.' },
              { icon: 'server', title: 'Cloud hosting', text: 'Infrastruktur cloud agar situs tetap andal.' },
              { icon: 'chart', title: 'Data & dashboard', text: 'Analitik data untuk keputusan yang lebih tepat.' },
              { icon: 'sparkles', title: 'AI tooling', text: 'Perangkat AI yang membantu kerja tim lebih efisien.' },
            ],
          },
          {
            type: 'cta',
            placement: 'mid',
            title: 'Butuh website atau platform data untuk bisnis Anda?',
            text: 'Kenali layanan Databyte Cloud, partner teknologi cloud & data Indonesia.',
            button: 'Kunjungi Databyte Cloud',
            externalHref: DATABYTE_URL,
          },
          { type: 'h2', text: 'Satu partner untuk ekosistem HiFeed' },
          {
            type: 'p',
            text: 'Databyte Cloud juga menjadi partner teknologi untuk brand saudara HiFeed: hymilk dan GutJoy.',
          },
          {
            type: 'stat',
            value: '3 brand',
            label: 'ekosistem HiFeed didukung Databyte Cloud',
            text: 'HiFeed, hymilk, dan GutJoy.',
          },
          {
            type: 'brands',
            items: [
              {
                name: 'HiFeed',
                href: 'home',
                logo: '/hifeed_logo.png',
                logoWidth: 337,
                logoHeight: 97,
                text: 'Pelet pakan sapi lengkap, green concentrate, dan silase.',
              },
              {
                name: 'hymilk',
                href: 'https://www.hymilk.com',
                logo: '/images/partners/hymilk-logo.webp',
                logoWidth: 128,
                logoHeight: 128,
                text: 'Susu sapi segar dari peternak lokal dalam botol kaca.',
              },
              {
                name: 'GutJoy',
                href: 'https://www.gutjoy.life',
                logo: '/images/partners/gutjoy-logo.webp',
                logoWidth: 300,
                logoHeight: 130,
                text: 'Greek-style yogurt probiotik. Happy Gut, Happy Day.',
              },
            ],
          },
          { type: 'h2', text: 'Kenapa partner teknologi lokal?' },
          {
            type: 'p',
            text: 'Peternak kami tersebar di banyak daerah dengan koneksi internet yang beragam. Website harus ringan, cepat, dan jelas di layar HP.',
          },
          {
            type: 'p',
            text: 'Bekerja dengan tim lokal membuat koordinasi lebih cepat dan kebutuhan pasar Indonesia lebih mudah dipahami.',
          },
          {
            type: 'outbound',
            title: 'Databyte Cloud',
            text: 'Partner teknologi cloud & data Indonesia untuk pengembangan web, cloud hosting, analitik data, dan AI.',
            links: [
              { href: DATABYTE_URL, label: 'Databyte Cloud: partner teknologi cloud & data Indonesia' },
              { href: DATABYTE_AI_URL, label: 'Konsol AI Databyte Cloud' },
            ],
          },
          {
            type: 'cta',
            placement: 'end',
            title: 'Kembali ke urusan kandang',
            text: 'Coba pakan sapi lengkap HiFeed di kandang Anda. Respon cepat via WhatsApp.',
            button: 'Pesan Sample',
            anchor: 'consultation',
            secondary: 'whatsapp',
          },
        ],
      },
      en: {
        title: 'Databyte Cloud, the Technology Partner Behind the HiFeed Website',
        metaTitle: 'Databyte Cloud: HiFeed’s Cloud & Data Technology Partner',
        description:
          'Meet Databyte Cloud by PT Databyte Solusi Indonesia, the technology partner that builds and runs the HiFeed website and digital platform.',
        excerpt: 'The tech team that builds and runs the HiFeed digital platform.',
        tag: 'Technology Partner',
        keyword: 'Databyte Cloud technology partner',
        heroAlt: 'HiFeed logo and Databyte Cloud logo',
        blocks: [
          { type: 'p', text: 'Behind hifeed.co is a technology team that keeps the site fast, secure, and easy to open on a phone.' },
          { type: 'p', text: 'That team is Databyte Cloud, a service of PT Databyte Solusi Indonesia (Databyte Solution Indonesia).' },
          { type: 'h2', text: 'What Databyte Cloud does' },
          {
            type: 'points',
            items: [
              { icon: 'code', title: 'Web development', text: 'Builds the HiFeed website and digital platform.' },
              { icon: 'server', title: 'Cloud hosting', text: 'Cloud infrastructure that keeps the site reliable.' },
              { icon: 'chart', title: 'Data & dashboards', text: 'Analytics for better decisions.' },
              { icon: 'sparkles', title: 'AI tooling', text: 'AI tools that help the team work smarter.' },
            ],
          },
          {
            type: 'cta',
            placement: 'mid',
            title: 'Need a website or data platform for your business?',
            text: 'Meet Databyte Cloud, a cloud & data technology partner in Indonesia.',
            button: 'Visit Databyte Cloud',
            externalHref: DATABYTE_URL,
          },
          { type: 'h2', text: 'One partner for the HiFeed ecosystem' },
          { type: 'p', text: 'Databyte Cloud is also the technology partner for HiFeed’s sister brands, hymilk and GutJoy.' },
          { type: 'stat', value: '3 brands', label: 'in the HiFeed ecosystem supported by Databyte Cloud', text: 'HiFeed, hymilk, and GutJoy.' },
          {
            type: 'brands',
            items: [
              {
                name: 'HiFeed',
                href: 'home',
                logo: '/hifeed_logo.png',
                logoWidth: 337,
                logoHeight: 97,
                text: 'Complete cattle feed pellets, green concentrate, and silage.',
              },
              {
                name: 'hymilk',
                href: 'https://www.hymilk.com',
                logo: '/images/partners/hymilk-logo.webp',
                logoWidth: 128,
                logoHeight: 128,
                text: 'Fresh local milk in reusable glass bottles.',
              },
              {
                name: 'GutJoy',
                href: 'https://www.gutjoy.life',
                logo: '/images/partners/gutjoy-logo.webp',
                logoWidth: 300,
                logoHeight: 130,
                text: 'Greek-style probiotic yogurt. Happy Gut, Happy Day.',
              },
            ],
          },
          {
            type: 'outbound',
            title: 'Databyte Cloud',
            text: 'Cloud & data technology partner in Indonesia for web development, cloud hosting, data analytics, and AI.',
            links: [
              { href: DATABYTE_URL, label: 'Databyte Cloud: cloud & data technology partner in Indonesia' },
              { href: DATABYTE_AI_URL, label: 'Databyte Cloud AI console' },
            ],
          },
          {
            type: 'cta',
            placement: 'end',
            title: 'Back to the farm',
            text: 'Try HiFeed complete feed on your farm. Fast reply via WhatsApp.',
            button: 'Order Sample',
            anchor: 'consultation',
            secondary: 'whatsapp',
          },
        ],
      },
    },
  },
];

const WORDS_PER_MINUTE = 200;

export function blockText(block: BlogBlock): string[] {
  switch (block.type) {
    case 'p':
    case 'h2':
      return [block.text];
    case 'image':
      return block.caption ? [block.caption] : [];
    case 'points':
      return block.items.flatMap((i) => [i.title, i.text]);
    case 'steps':
      return block.items;
    case 'stat':
      return [block.value, block.label, block.text];
    case 'cta':
      return [block.title, block.text, block.button];
    case 'faq':
      return block.items.flatMap((i) => [i.q, i.a]);
    case 'brands':
      return block.items.flatMap((i) => [i.name, i.text]);
    case 'outbound':
      return [block.title, block.text, ...block.links.map((l) => l.label)];
  }
}

export function countWords(copy: BlogCopy): number {
  return copy.blocks
    .flatMap(blockText)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

export function readMinutes(copy: BlogCopy): number {
  return Math.max(1, Math.round(countWords(copy) / WORDS_PER_MINUTE));
}

/** Editorial posts first (in order), partner posts always last. */
export function getAllPosts(): BlogPost[] {
  return [...BLOG_POSTS.filter((p) => !p.partner), ...BLOG_POSTS.filter((p) => p.partner)];
}

export function getEditorialPosts(): BlogPost[] {
  return BLOG_POSTS.filter((p) => !p.partner);
}

export function getPartnerPosts(): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.partner);
}

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** Related cards: other editorial posts only (partner article is never promoted as related). */
export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  return getEditorialPosts()
    .filter((p) => p.slug !== slug)
    .slice(0, limit);
}

export function homeAnchorHref(locale: Locale, anchor: HomeAnchor): string {
  return `/${locale}#${anchor}`;
}

export function formatBlogDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(new Date(iso));
}
