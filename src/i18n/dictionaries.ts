export type Locale = 'en' | 'id';

export interface NavDict {
  products: string;
  highlights: string;
  proof: string;
  stories: string;
  contact: string;
  orderCta: string;
  language: string;
  skipToContent: string;
}

export interface HeroDict {
  title: string; // contains {highlight}
  highlight: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  imageAlt: string;
}

export interface CalloutItem {
  id: string;
  line1: string;
  line2: string;
}

export interface HighlightsDict {
  headingLine1: string;
  headingLine2: string;
  body: string;
  cta: string;
  imageAlt: string;
  callouts: CalloutItem[];
}

export interface ProductCatalogItem {
  id: string;
  name: string;
  code: string;
  tag: string;
  spec1: string;
  spec2: string;
  cta: string;
  imageAlt: string;
}

export interface ProductPerkItem {
  icon: string;
  title: string;
  desc: string;
}

export interface ProductsDict {
  title: string;
  subtitle: string;
  catalog: ProductCatalogItem[];
  perks: ProductPerkItem[];
}

export interface PalatabilityDict {
  title: string;
  subtitle: string;
  videoCaption: string;
  fieldPhotoCaption: string;
}

export interface StoriesDict {
  title: string;
  quote: string;
  farmerName: string;
  farmerDesc: string;
  partnersLabel: string;
}

export interface SimulatorDict {
  title: string;
  subtitle: string;
  herdLabel: string;
  herdUnit: string;
  costLabel: string;
  costUnit: string;
  hoursLabel: string;
  hoursUnit: string;
  monthlySavingsLabel: string;
  hoursSavedLabel: string;
  hoursUnitShort: string;
  sacksLabel: string;
  sacksUnit: string;
  cta: string;
  disclaimer: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqDict {
  title: string;
  questions: FaqItem[];
}

export interface ConsultationDict {
  title: string;
  subtitle: string;
  tabBuy: string;
  tabCollaborate: string;
  name: string;
  whatsapp: string;
  email: string;
  farmName: string;
  organization: string;
  location: string;
  productInterest: string;
  herdSize: string;
  dailyFeed: string;
  partnershipType: string;
  partnershipFeedlot: string;
  partnershipCooperative: string;
  partnershipSustainability: string;
  partnershipResearch: string;
  partnershipOther: string;
  message: string;
  submitBuy: string;
  submitCollaborate: string;
  submitting: string;
  directWaLabel: string;
  successTitle: string;
  successDesc: string;
  openWhatsapp: string;
  resetForm: string;
  genericError: string;
  requiredAlert: string;
}

export interface FooterDict {
  about: string;
  company: string;
  address: string;
  copyright: string;
  productsMenu: string;
  completePellet: string;
  greenConcentrate: string;
  silage: string;
  calculator: string;
  supportMenu: string;
  privacyPolicy: string;
  termsOfService: string;
  contact: string;
}

export interface LegalDict {
  privacyTitle: string;
  privacyUpdated: string;
  privacyIntro: string;
  privacyDataTitle: string;
  privacyDataBody: string;
  privacyUseTitle: string;
  privacyUseBody: string;
  privacyContactTitle: string;
  privacyContactBody: string;
  termsTitle: string;
  termsUpdated: string;
  termsIntro: string;
  termsEstimatesTitle: string;
  termsEstimatesBody: string;
  termsSupplyTitle: string;
  termsSupplyBody: string;
  backHome: string;
}

export interface MetaDict {
  title: string;
  description: string;
  ogImageAlt: string;
}

export interface Dictionary {
  meta: MetaDict;
  nav: NavDict;
  hero: HeroDict;
  highlights: HighlightsDict;
  products: ProductsDict;
  palatability: PalatabilityDict;
  stories: StoriesDict;
  simulator: SimulatorDict;
  faq: FaqDict;
  consultation: ConsultationDict;
  footer: FooterDict;
  legal: LegalDict;
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    meta: {
      title: 'HiFeed | Complete Cattle Feed Pellets, Concentrate & Silage',
      description:
        'Ready-to-serve cattle feed pellets, green concentrate, and fermented silage from HiFeed. Cut feed costs up to 30%, save 5 hours daily, and lower methane.',
      ogImageAlt: 'HiFeed Complete Feed Pellets KOPT 1-1 for modern cattle farming',
    },
    nav: {
      products: 'Products',
      highlights: 'Why HiFeed',
      proof: 'Proof',
      stories: 'Stories',
      contact: 'Contact',
      orderCta: 'Order Sample',
      language: 'Language',
      skipToContent: 'Skip to main content',
    },
    hero: {
      title: 'Complete Feed. {highlight}',
      highlight: 'Better Margin.',
      subtitle:
        'Ready-to-serve pellets and silage for beef and dairy cattle. Cut costs 30%, skip forage prep, lower methane 50%.',
      primaryCta: 'Order Sample',
      secondaryCta: 'Explore Products',
      imageAlt: 'HiFeed Complete Feed Pellets KOPT 1-1 50 kg sack with dark-green feed pellets',
    },
    highlights: {
      headingLine1: 'One formula.',
      headingLine2: 'All they need.',
      body: 'Balanced nutrition compressed into crisp, aromatic pellets that cattle finish eagerly without hours of cutting and mixing.',
      cta: 'Request Sample',
      imageAlt: 'Brushed steel scoop overflowing with dark-green HiFeed cattle feed pellets',
      callouts: [
        { id: 'ready', line1: 'Ready to serve', line2: 'zero daily prep' },
        { id: 'cost', line1: 'Cut feed cost', line2: 'up to 30%' },
        { id: 'methane', line1: 'Up to 50%', line2: 'less methane' },
        { id: 'taste', line1: 'Crisp aroma', line2: 'high intake' },
      ],
    },
    products: {
      title: 'HiFeed Product Line',
      subtitle: 'Pick the right feed format for your barn and growth target.',
      catalog: [
        {
          id: 'complete_pellet',
          name: 'Complete Feed Pellet',
          code: 'KOPT 1-1',
          tag: 'Beef & Dairy Cattle',
          spec1: 'All-in-one ready to feed',
          spec2: '50 kg woven sack',
          cta: 'Order Sample',
          imageAlt: 'HiFeed Complete Feed Pellets KOPT 1-1 50 kg sack with pellets',
        },
        {
          id: 'green_concentrate',
          name: 'Green Concentrate Pellet',
          code: 'Pellet GC',
          tag: 'Fattening & Milk Yield',
          spec1: 'Dense protein & energy',
          spec2: 'High feed efficiency',
          cta: 'Order Sample',
          imageAlt: 'HiFeed Green Concentrate Pellet 50 kg sack with dense pellets',
        },
        {
          id: 'silage',
          name: 'Fermented Silage',
          code: 'Silage',
          tag: 'Year-Round Forage Stock',
          spec1: 'Hygienic anaerobic pack',
          spec2: 'Consistent moisture',
          cta: 'Order Sample',
          imageAlt: 'HiFeed Fermented Silage sealed pack with chopped golden-green forage',
        },
      ],
      perks: [
        { icon: 'clock', title: 'Save 5 Hours', desc: 'Pour straight into troughs.' },
        { icon: 'trending-down', title: '30% Lower Cost', desc: 'No extra supplements needed.' },
        { icon: 'leaf', title: '50% Less Methane', desc: 'Cleaner rumen digestion.' },
        { icon: 'truck', title: 'Reliable Supply', desc: 'Year-round barn delivery.' },
      ],
    },
    palatability: {
      title: 'Cattle Love It Immediately.',
      subtitle: 'See how herds respond at real feeding time.',
      videoCaption: 'Beef cattle eating HiFeed dark-green complete pellets eagerly.',
      fieldPhotoCaption: 'Real HiFeed pellets in hand, barn trough, and KOPT 1-1 50 kg sack.',
    },
    stories: {
      title: 'Real Farmers, Real Results.',
      quote:
        'Feed costs dropped 35%, my cattle finish every scoop eagerly, and I save 5 hours of farm work every single day.',
      farmerName: 'Pak Karim',
      farmerDesc: 'Cattle Farmer, West Java',
      partnersLabel: 'Trusted by agritech & industry partners',
    },
    simulator: {
      title: 'Estimate Your Farm Savings',
      subtitle: 'Slide your herd size and daily spend for a quick benchmark.',
      herdLabel: 'Herd Size',
      herdUnit: 'cattle',
      costLabel: 'Current Feed Spend / Head / Day',
      costUnit: 'IDR',
      hoursLabel: 'Daily Feed Prep Time',
      hoursUnit: 'hrs/day',
      monthlySavingsLabel: 'Est. Monthly Savings (30%)',
      hoursSavedLabel: 'Labor Saved / Month',
      hoursUnitShort: 'hrs',
      sacksLabel: 'Est. Monthly Volume',
      sacksUnit: 'sacks (50 kg)',
      cta: 'Send Estimate & Order Sample',
      disclaimer: 'Indicative estimate based on 30% target savings and 3 kg/head/day baseline.',
    },
    faq: {
      title: 'Quick Questions',
      questions: [
        {
          question: 'How fast do cattle adapt to HiFeed pellets?',
          answer:
            'Most herds adapt within 3 to 7 days by gradually mixing HiFeed pellets with existing forage before moving to full rations.',
        },
        {
          question: 'Do I still need to cut grass when using Complete Feed Pellet (KOPT 1-1)?',
          answer:
            'No. KOPT 1-1 already combines forage fiber, energy, and minerals in one ready-to-serve pellet.',
        },
        {
          question: 'Can feedlots, cooperatives, or enterprises order at scale?',
          answer:
            'Yes. We supply regular 50 kg sack shipments for farms, cooperatives, and commercial feedlots across Indonesia.',
        },
      ],
    },
    consultation: {
      title: 'Order Sample or Collaborate',
      subtitle: 'Tell us your herd size or partnership goal. Fast response via WhatsApp.',
      tabBuy: 'Order Sample / Feed',
      tabCollaborate: 'Partner & Collaborate',
      name: 'Full Name',
      whatsapp: 'WhatsApp Number',
      email: 'Work Email',
      farmName: 'Farm Name',
      organization: 'Company / Cooperative',
      location: 'City / Region',
      productInterest: 'Product Interest',
      herdSize: 'Herd Size (optional)',
      dailyFeed: 'Daily Feed / Cow in kg (optional)',
      partnershipType: 'Collaboration Focus',
      partnershipFeedlot: 'Feedlot & Commercial Supply',
      partnershipCooperative: 'Cooperative & Distribution',
      partnershipSustainability: 'Low-Emission Supply Chain',
      partnershipResearch: 'R&D or Strategic Investment',
      partnershipOther: 'Other Partnership',
      message: 'Notes (optional)',
      submitBuy: 'Send & Chat on WhatsApp',
      submitCollaborate: 'Request Partnership Call',
      submitting: 'Sending...',
      directWaLabel: 'Chat WhatsApp Directly',
      successTitle: 'Inquiry Received',
      successDesc: 'Our team has received your request. Continue directly on WhatsApp for faster service.',
      openWhatsapp: 'Open WhatsApp Chat',
      resetForm: 'Send Another Inquiry',
      genericError: 'Unable to submit right now. Please retry or chat with us directly on WhatsApp.',
      requiredAlert: 'Please complete the highlighted fields.',
    },
    footer: {
      about: 'Modern cattle nutrition: complete pellets, green concentrate, and fermented silage built for profitable, low-emission farms.',
      company: 'FeedX Pte Ltd',
      address: '33A Pagoda St, Singapore 059192',
      copyright: 'All rights reserved.',
      productsMenu: 'Products',
      completePellet: 'Complete Feed Pellet',
      greenConcentrate: 'Green Concentrate',
      silage: 'Fermented Silage',
      calculator: 'Savings Calculator',
      supportMenu: 'Support',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      contact: 'Contact',
    },
    legal: {
      privacyTitle: 'Privacy Policy',
      privacyUpdated: 'Last updated: December 2026',
      privacyIntro:
        'HiFeed (PT HiFeed Climate Tech Ventures / FeedX Pte Ltd) respects your privacy and collects only the details needed to respond to your feed sample or partnership request.',
      privacyDataTitle: 'Information We Collect',
      privacyDataBody:
        'When you submit a consultation form, we receive your name, WhatsApp number, optional email, farm or company name, location, and optional herd parameters. We use anonymized analytics without storing personal phone numbers or emails in tracking events.',
      privacyUseTitle: 'How We Use Information',
      privacyUseBody:
        'Your inquiry is routed internally to our sales or partnership team solely to provide feed quotes, sample logistics, or collaboration responses. We never sell personal data to third parties.',
      privacyContactTitle: 'Data Requests',
      privacyContactBody:
        'To update or delete your submitted inquiry details, email contact@hifeed.co.',
      termsTitle: 'Terms of Service',
      termsUpdated: 'Last updated: December 2026',
      termsIntro:
        'By using hifeed.co, you agree to these terms governing informational content, feed calculators, and commercial inquiries.',
      termsEstimatesTitle: 'Savings Estimates',
      termsEstimatesBody:
        'Calculator outputs are indicative estimates based on typical farm benchmarks. Actual cost savings and animal performance depend on breed, barn management, and feeding consistency.',
      termsSupplyTitle: 'Supply & Commercial Agreements',
      termsSupplyBody:
        'Commercial pricing, minimum orders, delivery schedules, and trial terms are confirmed separately via formal quotation from PT HiFeed Climate Tech Ventures or FeedX Pte Ltd.',
      backHome: 'Back to HiFeed Home',
    },
  },
  id: {
    meta: {
      title: 'Pakan Sapi Lengkap: Pelet, Konsentrat & Silase | HiFeed',
      description:
        'Pakan sapi modern siap saji dari HiFeed: Complete Feed Pellet KOPT 1-1, Green Concentrate, dan Silase. Hemat biaya 30%, tanpa ngarit, metana turun 50%.',
      ogImageAlt: 'Pelet Pakan Sapi Lengkap HiFeed KOPT 1-1 untuk peternakan modern',
    },
    nav: {
      products: 'Produk',
      highlights: 'Keunggulan',
      proof: 'Bukti',
      stories: 'Cerita',
      contact: 'Kontak',
      orderCta: 'Pesan Sample',
      language: 'Bahasa',
      skipToContent: 'Langsung ke konten utama',
    },
    hero: {
      title: 'Pakan sapi lengkap, {highlight}',
      highlight: 'tanpa ngarit setiap hari.',
      subtitle:
        'Pelet & silase siap saji untuk sapi potong dan perah. Hemat biaya 30%, tanpa ngarit, metana -50%.',
      primaryCta: 'Pesan Sample',
      secondaryCta: 'Lihat Produk',
      imageAlt: 'Karung 50 kg HiFeed Complete Feed Pellets KOPT 1-1 dengan tumpukan pelet hijau tua',
    },
    highlights: {
      headingLine1: 'Satu pakan.',
      headingLine2: 'Semua cukup.',
      body: 'Nutrisi seimbang dalam bentuk pelet renyah beraroma segar yang langsung disukai ternak, tanpa ngarit dan campur pakan setiap hari.',
      cta: 'Coba Sample',
      imageAlt: 'Sekop stainless penuh pelet pakan sapi hijau tua HiFeed',
      callouts: [
        { id: 'ready', line1: 'Siap saji', line2: 'tanpa ngarit' },
        { id: 'cost', line1: 'Hemat biaya', line2: 'hingga 30%' },
        { id: 'methane', line1: 'Emisi metana', line2: 'turun 50%' },
        { id: 'taste', line1: 'Aroma segar', line2: 'disukai ternak' },
      ],
    },
    products: {
      title: 'Produk Pakan HiFeed',
      subtitle: 'Tiga pilihan pakan praktis untuk produktivitas kandang yang stabil.',
      catalog: [
        {
          id: 'complete_pellet',
          name: 'Complete Feed Pellet',
          code: 'KOPT 1-1',
          tag: 'Sapi Potong & Perah',
          spec1: 'Pakan lengkap siap saji',
          spec2: 'Kemasan karung 50 kg',
          cta: 'Pesan Sample',
          imageAlt: 'Karung 50 kg HiFeed Complete Feed Pellets KOPT 1-1 dengan pelet',
        },
        {
          id: 'green_concentrate',
          name: 'Green Concentrate Pellet',
          code: 'Pellet GC',
          tag: 'Penggemukan & Susu',
          spec1: 'Padat protein & energi',
          spec2: 'Efisiensi bobot tinggi',
          cta: 'Pesan Sample',
          imageAlt: 'Karung 50 kg HiFeed Green Concentrate Pellet dengan pelet padat',
        },
        {
          id: 'silage',
          name: 'Fermented Silage',
          code: 'Silase',
          tag: 'Stok Hijauan Stabil',
          spec1: 'Fermentasi higienis',
          spec2: 'Awet lintas musim',
          cta: 'Pesan Sample',
          imageAlt: 'Kemasan HiFeed Fermented Silage dengan cacahan silase hijauan segar',
        },
      ],
      perks: [
        { icon: 'clock', title: 'Hemat 5 Jam', desc: 'Langsung tuang ke palung.' },
        { icon: 'trending-down', title: 'Hemat Biaya 30%', desc: 'Tanpa suplemen tambahan.' },
        { icon: 'leaf', title: 'Metana -50%', desc: 'Pencernaan rumen lebih efisien.' },
        { icon: 'truck', title: 'Pasokan Stabil', desc: 'Stok siap kirim sepanjang tahun.' },
      ],
    },
    palatability: {
      title: 'Ternak Langsung Lahap.',
      subtitle: 'Lihat sendiri respons sapi di kandang saat jam makan.',
      videoCaption: 'Sapi potong makan pelet pakan lengkap HiFeed dengan lahap.',
      fieldPhotoCaption: 'Foto asli pelet HiFeed di tangan, palung kandang, dan karung 50 kg KOPT 1-1.',
    },
    stories: {
      title: 'Peternak Nyata, Hasil Nyata.',
      quote:
        'Biaya pakan turun 35%, sapi makin sehat dan lahap, saya juga hemat 5 jam kerja setiap hari.',
      farmerName: 'Pak Karim',
      farmerDesc: 'Peternak Sapi, Jawa Barat',
      partnersLabel: 'Dipercaya mitra agrikultur & inovasi',
    },
    simulator: {
      title: 'Hitung Penghematan Kandang',
      subtitle: 'Geser populasi sapi dan biaya pakan harian Anda untuk estimasi cepat.',
      herdLabel: 'Populasi Ternak',
      herdUnit: 'ekor',
      costLabel: 'Biaya Pakan Saat Ini / Ekor / Hari',
      costUnit: 'Rp',
      hoursLabel: 'Waktu Ngarit & Racik Harian',
      hoursUnit: 'jam/hari',
      monthlySavingsLabel: 'Estimasi Hemat / Bulan (30%)',
      hoursSavedLabel: 'Waktu Dihemat / Bulan',
      hoursUnitShort: 'jam',
      sacksLabel: 'Estimasi Kebutuhan / Bulan',
      sacksUnit: 'karung (50 kg)',
      cta: 'Kirim Estimasi & Pesan Sample',
      disclaimer: 'Estimasi indikatif berbasis target hemat 30% dan kebutuhan rata-rata 3 kg/ekor/hari.',
    },
    faq: {
      title: 'Pertanyaan Umum',
      questions: [
        {
          question: 'Berapa lama sapi beradaptasi dengan pelet HiFeed?',
          answer:
            'Umumnya 3 sampai 7 hari dengan mencampurkan pelet secara bertahap bersama pakan lama hingga sapi beralih penuh.',
        },
        {
          question: 'Apakah masih perlu ngarit rumput kalau pakai Complete Feed Pellet (KOPT 1-1)?',
          answer:
            'Tidak perlu. KOPT 1-1 sudah berisi serat hijauan, energi, dan mineral seimbang dalam satu pelet siap saji.',
        },
        {
          question: 'Apakah melayani pengiriman rutin untuk feedlot atau koperasi?',
          answer:
            'Ya. Kami melayani pengiriman rutin kemasan karung 50 kg untuk peternakan mandiri, koperasi, hingga feedlot komersial.',
        },
      ],
    },
    consultation: {
      title: 'Pesan Sample atau Kolaborasi',
      subtitle: 'Isi kebutuhan kandang atau rencana kemitraan Anda. Respon cepat via WhatsApp.',
      tabBuy: 'Pesan Sample / Pakan',
      tabCollaborate: 'Kolaborasi & Mitra',
      name: 'Nama Lengkap',
      whatsapp: 'Nomor WhatsApp',
      email: 'Email Kerja',
      farmName: 'Nama Peternakan',
      organization: 'Perusahaan / Koperasi',
      location: 'Kota / Kabupaten',
      productInterest: 'Produk Diminati',
      herdSize: 'Jumlah Sapi (opsional)',
      dailyFeed: 'Pakan Harian / Ekor dalam kg (opsional)',
      partnershipType: 'Bidang Kolaborasi',
      partnershipFeedlot: 'Pasokan Feedlot & Komersial',
      partnershipCooperative: 'Koperasi & Distribusi',
      partnershipSustainability: 'Rantai Pasok Rendah Emisi',
      partnershipResearch: 'Riset & Investasi Strategis',
      partnershipOther: 'Kemitraan Lainnya',
      message: 'Catatan (opsional)',
      submitBuy: 'Kirim & Chat via WhatsApp',
      submitCollaborate: 'Ajukan Jadwal Kolaborasi',
      submitting: 'Mengirim...',
      directWaLabel: 'Chat WhatsApp Langsung',
      successTitle: 'Permintaan Terkirim',
      successDesc: 'Tim kami sudah menerima pesan Anda. Lanjutkan chat via WhatsApp agar langsung diproses.',
      openWhatsapp: 'Buka Chat WhatsApp',
      resetForm: 'Kirim Permintaan Lain',
      genericError: 'Gagal mengirim sekarang. Silakan coba lagi atau langsung hubungi kami via WhatsApp.',
      requiredAlert: 'Mohon lengkapi kolom yang ditandai.',
    },
    footer: {
      about: 'Nutrisi ternak modern: pelet pakan lengkap, green concentrate, dan silase untuk peternakan yang lebih hemat dan rendah emisi.',
      company: 'PT HiFeed Climate Tech Ventures',
      address: 'Jl. K.H. Ahmad Dahlan No. 20, Malabar, Lengkong, Bandung, Jawa Barat 40262',
      copyright: 'Hak cipta dilindungi.',
      productsMenu: 'Produk',
      completePellet: 'Complete Feed Pellet',
      greenConcentrate: 'Green Concentrate',
      silage: 'Fermented Silage',
      calculator: 'Kalkulator Hemat',
      supportMenu: 'Dukungan',
      privacyPolicy: 'Kebijakan Privasi',
      termsOfService: 'Syarat Layanan',
      contact: 'Kontak',
    },
    legal: {
      privacyTitle: 'Kebijakan Privasi',
      privacyUpdated: 'Terakhir diperbarui: Desember 2026',
      privacyIntro:
        'HiFeed (PT HiFeed Climate Tech Ventures / FeedX Pte Ltd) menghargai privasi Anda dan hanya mengumpulkan data yang dibutuhkan untuk menanggapi permintaan sample pakan atau kolaborasi.',
      privacyDataTitle: 'Data yang Kami Kumpulkan',
      privacyDataBody:
        'Saat Anda mengisi formulir, kami menerima nama, nomor WhatsApp, email opsional, nama peternakan atau perusahaan, lokasi, dan informasi ternak opsional. Analitik situs kami tidak menyimpan nomor WA atau email pribadi.',
      privacyUseTitle: 'Penggunaan Data',
      privacyUseBody:
        'Data Anda diteruskan ke tim sales atau kemitraan HiFeed semata untuk memproses pengiriman sample, penawaran pakan, atau diskusi kerja sama. Kami tidak pernah menjual data pribadi ke pihak ketiga.',
      privacyContactTitle: 'Permintaan Penghapusan Data',
      privacyContactBody:
        'Untuk memperbarui atau menghapus data yang pernah dikirim, hubungi contact@hifeed.co.',
      termsTitle: 'Syarat Layanan',
      termsUpdated: 'Terakhir diperbarui: Desember 2026',
      termsIntro:
        'Dengan mengakses hifeed.co, Anda menyetujui syarat penggunaan informasi produk, kalkulator estimasi, dan formulir pemesanan kami.',
      termsEstimatesTitle: 'Estimasi Penghematan',
      termsEstimatesBody:
        'Angka pada kalkulator bersifat indikatif berdasarkan rata-rata lapangan. Hasil aktual bergantung pada jenis ternak, manajemen kandang, dan konsistensi pemberian pakan.',
      termsSupplyTitle: 'Pasokan & Kerja Sama',
      termsSupplyBody:
        'Harga resmi, jumlah minimum pesanan, dan jadwal pengiriman dikonfirmasi terpisah melalui penawaran resmi dari PT HiFeed Climate Tech Ventures atau FeedX Pte Ltd.',
      backHome: 'Kembali ke Beranda HiFeed',
    },
  },
};
