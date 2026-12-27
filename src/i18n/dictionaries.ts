export type Locale = 'en' | 'id';

export interface NavDict {
  challenges: string;
  solution: string;
  benefits: string;
  simulator: string;
  palatability: string;
  stories: string;
  mrv: string;
  careers: string;
  consultationCta: string;
  language: string;
  investorsCta: string;
}

export interface FormulaLayerItem {
  id: string;
  label: string;
  metric: string;
  detail: string;
}

export interface HeroDict {
  badge: string;
  title: string; // contains placeholder {highlight}
  highlight: string;
  subtitle: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  formulaLayers: FormulaLayerItem[];
}

export interface ChallengeItem {
  metric: string;
  unit: string;
  title: string;
  description: string;
}

export interface ChallengesDict {
  badge: string;
  titleA: string;
  titleB: string;
  subtitle: string;
  card1Title: string;
  card1Desc: string;
  card2Title: string;
  card2Desc: string;
  card3Title: string;
  card3Desc: string;
  card4Title: string;
  card4Desc: string;
}

export interface SolutionStageItem {
  step: string;
  tag: string;
  title: string;
  description: string;
  metricValue: string;
  metricLabel: string;
}

export interface SolutionDict {
  badge: string;
  titleA: string;
  titleB: string;
  subtitle: string;
  card1Title: string;
  card1Desc: string;
  card2Title: string;
  card2Desc: string;
  card3Title: string;
  card3Desc: string;
  stages: SolutionStageItem[];
  entericCompareTitle: string;
  entericBaselineLabel: string;
  entericProjectLabel: string;
  entericUnit: string;
  entericNote: string;
}

export interface BenefitItem {
  emoji: string;
  title: string;
  description: string;
}

export interface BenefitsDict {
  badge: string;
  titleA: string;
  titleB: string;
  subtitle: string;
  items: BenefitItem[];
}

export interface PalatabilityDict {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  fieldPhotoCaption: string;
  videoCaption: string;
}

export interface ImpactStat {
  value: string;
  label: string;
}

export interface ImpactDict {
  badge: string;
  titleA: string;
  titleB: string;
  subtitle: string;
  missionTitle: string;
  missionDesc: string;
  visionTitle: string;
  visionDesc: string;
  mrvTitle: string;
  mrvDisclaimer: string;
  mrvCta: string;
  mrvReportCta: string;
  stats: ImpactStat[];
}

export interface SimulatorDict {
  titleA: string;
  titleB: string;
  subtitle: string;
  herdLabel: string;
  herdUnit: string;
  costLabel: string;
  costUnit: string;
  hoursLabel: string;
  hoursUnit: string;
  monthlySavingsLabel: string;
  annualSavingsLabel: string;
  hoursSavedLabel: string;
  hoursSavedUnit: string;
  methaneAvoidedLabel: string;
  methaneAvoidedUnit: string;
  disclaimer: string;
  sendToSalesCta: string;
}

export interface StoriesDict {
  badge: string;
  titleA: string;
  titleB: string;
  subtitle: string;
  quote: string;
  farmerName: string;
  farmerDesc: string;
  resultBadge1: string;
  resultBadge2: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqDict {
  titleA: string;
  titleB: string;
  subtitle: string;
  questions: FaqItem[];
}

export interface ConsultationDict {
  title: string;
  subtitle: string;
  tabBuy: string;
  tabCollab: string;
  name: string;
  whatsapp: string;
  email: string;
  farmName: string;
  organization: string;
  location: string;
  herdSize: string;
  feedType: string;
  dailyFeed: string;
  partnershipType: string;
  partnershipFeedlot: string;
  partnershipCoop: string;
  partnershipCarbon: string;
  partnershipInvest: string;
  partnershipOther: string;
  message: string;
  submit: string;
  submitCollab: string;
  requiredAlert: string;
  simulationAttachedLabel: string;
  successTitle: string;
  successDesc: string;
  openWhatsappAgain: string;
  emailFallback: string;
}

export interface FooterDict {
  about: string;
  addressTitle: string;
  company: string;
  address: string;
  copyright: string;
  solutionsMenu: string;
  feedTech: string;
  costReduction: string;
  carbonImpact: string;
  successStories: string;
  supportMenu: string;
  privacyPolicy: string;
  termsOfService: string;
  contact: string;
  partnersTitle: string;
  partnersDesc: string;
}

export interface LegalDict {
  backHome: string;
  lastUpdated: string;
  privacyTitle: string;
  privacyIntro: string;
  privacyCollectTitle: string;
  privacyCollectBody: string;
  privacyUseTitle: string;
  privacyUseBody: string;
  privacyRetentionTitle: string;
  privacyRetentionBody: string;
  termsTitle: string;
  termsIntro: string;
  termsEstimateTitle: string;
  termsEstimateBody: string;
  termsMrvTitle: string;
  termsMrvBody: string;
  termsContactTitle: string;
  termsContactBody: string;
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
  challenges: ChallengesDict;
  solution: SolutionDict;
  benefits: BenefitsDict;
  palatability: PalatabilityDict;
  impact: ImpactDict;
  simulator: SimulatorDict;
  stories: StoriesDict;
  faq: FaqDict;
  consultation: ConsultationDict;
  footer: FooterDict;
  legal: LegalDict;
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    meta: {
      title: 'HiFeed | Complete Cattle Feed Pellets, -50% Methane & -30% Cost',
      description:
        'Carbon-negative complete cattle feed pellets engineered from Indigofera. Cut feed costs 30%, save 4-6 labor hours daily, and reduce enteric methane by up to 50%.',
      ogImageAlt: 'HiFeed Complete Feed Pellets KOPT 1-1 for sustainable cattle farming',
    },
    nav: {
      challenges: 'Challenges',
      solution: 'Formula',
      benefits: 'Benefits',
      simulator: 'Simulator',
      palatability: 'Proof',
      stories: 'Stories',
      mrv: 'MRV',
      careers: 'Careers',
      consultationCta: 'Start Consultation',
      language: 'Language',
      investorsCta: 'View MRV Report',
    },
    hero: {
      badge: 'Engineered Indigofera Complete Feed',
      title: 'One Pellet. {highlight} Lower Methane, Higher Margin.',
      highlight: '50%',
      subtitle: 'Precision nutrition engineered for profitable, net-zero cattle.',
      description:
        'Complete feed pellets formulated from carbon-capturing Indigofera and balanced minerals. Cut feed costs 30% and slash enteric methane with tracked MRV.',
      primaryCta: 'Start Consultation',
      secondaryCta: 'Explore Carbon MRV',
      formulaLayers: [
        {
          id: 'indigofera',
          label: 'Indigofera Leaf Matrix',
          metric: '20 tCO2e/ha/yr',
          detail: 'High-protein tropical legume forage sequestering atmospheric carbon in roots and soil.',
        },
        {
          id: 'energy',
          label: 'Balanced Energy Grains',
          metric: '-30% Feed Cost',
          detail: 'Ready-to-feed complete nutrition replacing 4-6 hours of daily manual chopping and mixing.',
        },
        {
          id: 'methane',
          label: 'Anti-Methanogenic Core',
          metric: 'Up to -50% CH4',
          detail: 'Formulated to curb enteric methane fermentation from 1.01 to 0.597 tCO2e per cow per year.',
        },
      ],
    },
    challenges: {
      badge: 'Industry Reality',
      titleA: 'Why Traditional Feeding',
      titleB: 'Erodes Farm Margins',
      subtitle: 'Conventional forage and uncalibrated rations leave farmers exposed to cost spikes, manual labor, and methane loss.',
      card1Title: 'Escalating Feed Costs',
      card1Desc: 'Feed accounts for 60-70% of cattle operating spend, with raw ingredient prices climbing 15-20% annually.',
      card2Title: 'Labor-Intensive Prep',
      card2Desc: 'Manual grass cutting, chopping, and mixing consumes 4-6 hours every single day per crew.',
      card3Title: 'Dry-Season Supply Shocks',
      card3Desc: 'Seasonal forage scarcity and inconsistent nutrition trigger 20-30% weight and milk productivity drops.',
      card4Title: 'Rising Methane & Carbon Scrutiny',
      card4Desc: 'Enteric methane emissions and untraceable feed chains block access to premium green beef and carbon markets.',
    },
    solution: {
      badge: 'Carbon-Negative Formula',
      titleA: 'From Carbon Bank',
      titleB: 'to Net-Zero Cattle',
      subtitle: 'Every kilogram of HiFeed KOPT 1-1 connects regenerative Indonesian plantations directly to lower methane and higher daily weight gain.',
      card1Title: 'Carbon-Negative Cultivation',
      card1Desc: 'Regenerative Indigofera and Hybrid Napier stations actively pull carbon into soil and root biomass before harvest.',
      card2Title: 'Precision Anti-Methane Formula',
      card2Desc: 'Balanced digestible protein, natural energy, and minerals suppress rumen methane energy waste so more calories turn into meat and milk.',
      card3Title: 'Plug-and-Play Farm Economics',
      card3Desc: 'Consistent dry pellets replace wet grass logistics, cut feed spend 30%, and generate traceable MRV carbon data.',
      stages: [
        {
          step: '01',
          tag: 'Upstream Carbon Bank',
          title: 'Regenerative Indigofera & Hybrid Napier',
          description:
            'HiFeed procures and cultivates high-protein tropical legumes across tracked carbon bank plots, locking carbon into biomass and volcanic soil.',
          metricValue: '213.3 tCO2e',
          metricLabel: 'Tracked Carbon Bank sequestration across 7.23 ha',
        },
        {
          step: '02',
          tag: 'Rumen & Formula Science',
          title: 'Engineered to Curb Enteric Methane',
          description:
            'Instead of letting feed energy escape as rumen methane, our complete pellet shifts fermentation efficiency while keeping dry matter intake steady.',
          metricValue: '0.597 tCO2e',
          metricLabel: 'Project enteric factor vs 1.01 FAO SE Asia baseline',
        },
        {
          step: '03',
          tag: 'Farm & MRV Proof',
          title: 'Healthier Herds, Verified Trajectory',
          description:
            'Cattle adapt rapidly to aromatic complete pellets. Farmers save up to 5 hours daily while corporate partners gain auditable Scope 3 insetting data.',
          metricValue: '263.0 tCO2e',
          metricLabel: 'Cumulative tracked abatement in live MRV workbook',
        },
      ],
      entericCompareTitle: 'Enteric Methane Factor (FAO GLEAM SE Asia vs HiFeed Formula)',
      entericBaselineLabel: 'Conventional Baseline Diet',
      entericProjectLabel: 'HiFeed Complete Feed Formula',
      entericUnit: 'tCO2e / cow / year',
      entericNote: 'Internal MRV accounting constants (unaudited). Full methodology published on /mrv.',
    },
    benefits: {
      badge: 'Operational Edge',
      titleA: 'Built for Daily',
      titleB: 'Farm Profitability',
      subtitle: 'Six measurable advantages designed for both smallholder cattle farms and commercial feedlots.',
      items: [
        {
          emoji: 'clock',
          title: 'Zero Manual Mixing',
          description: 'Replace 4-6 hours of daily grass cutting and mixing with pour-and-feed complete pellets.',
        },
        {
          emoji: 'sparkles',
          title: 'High Palatability (+25% Intake)',
          description: 'Aromatic, compressed Indigofera pellets stimulate appetite and reduce selective leftover waste.',
        },
        {
          emoji: 'trending-down',
          title: '30% Lower Feed Spend',
          description: 'Dense, balanced nutrition eliminates expensive ad-hoc concentrates and supplements.',
        },
        {
          emoji: 'truck',
          title: '40% Lighter Logistics',
          description: 'Compact dry sacks cut transport volume, simplify barn storage, and stabilize dry-season stock.',
        },
        {
          emoji: 'activity',
          title: 'Consistent Daily Growth',
          description: 'Standardized formulation delivers predictable nutrient intake across every feeding cycle.',
        },
        {
          emoji: 'shield-check',
          title: 'Traceable Carbon Insetting',
          description: 'Feed distribution and plantation stocks feed directly into HiFeed MRV reporting for ESG buyers.',
        },
      ],
    },
    palatability: {
      badge: 'Barn Proof',
      title: 'Cattle Finish Every Trough',
      subtitle: 'The first question every farmer asks is whether cattle actually love dry pellets. Watch real herds at feeding time.',
      description:
        'Compressed for crisp bite and fresh Indigofera aroma, HiFeed KOPT 1-1 drives eager intake without wetting or extra additives.',
      fieldPhotoCaption: 'Real HiFeed pellets in hand, barn feeding trough, and KOPT 1-1 woven packaging.',
      videoCaption: 'Tropical beef cattle feeding enthusiastically on HiFeed dark-green complete pellets.',
    },
    impact: {
      badge: 'Live MRV Carbon Data',
      titleA: 'Measurable Abatement,',
      titleB: 'Zero Greenwashing',
      subtitle: 'We publish our real carbon accounting workbook openly across enteric reduction, raw material offtake, and carbon banks.',
      missionTitle: 'Our Mission',
      missionDesc:
        'Transform cattle farming through carbon-negative feed formulas that raise farmer income while cutting livestock methane at the source.',
      visionTitle: 'Our Vision',
      visionDesc:
        'Lead Southeast Asia into verifiable net-zero livestock production, bridging smallholder prosperity with corporate climate action.',
      mrvTitle: 'Tracked Carbon Abatement Breakdown',
      mrvDisclaimer: 'Figures reflect internal HiFeed MRV accounting (updated July 2026) and are not yet third-party verified.',
      mrvCta: 'Open Live MRV Dashboard',
      mrvReportCta: 'Download Investor Report',
      stats: [
        { value: '50%', label: 'Target Methane Cut' },
        { value: '30%', label: 'Feed Cost Savings' },
        { value: '263 t', label: 'Tracked CO2e Abated' },
        { value: '4-6 h', label: 'Daily Labor Saved' },
      ],
    },
    simulator: {
      titleA: 'Estimate Your Farm',
      titleB: 'Savings & Methane Cut',
      subtitle: 'Adjust your herd size and current feeding routine to estimate monthly Rupiah savings and annual enteric CO2e avoided.',
      herdLabel: 'Herd Size',
      herdUnit: 'cattle',
      costLabel: 'Current Daily Feed Cost / Cow',
      costUnit: '/ day',
      hoursLabel: 'Daily Manual Feed Prep Time',
      hoursUnit: 'hours / day',
      monthlySavingsLabel: 'Est. Monthly Feed Savings',
      annualSavingsLabel: 'Est. Annual Savings',
      hoursSavedLabel: 'Labor Time Freed',
      hoursSavedUnit: 'hours / month',
      methaneAvoidedLabel: 'Est. Enteric Methane Avoided',
      methaneAvoidedUnit: 'tCO2e / year',
      disclaimer:
        'Simulation estimate based on 30% target feed cost reduction and HiFeed MRV enteric constant (0.413 tCO2e/cow/yr, unaudited). Actual results depend on breed and baseline diet.',
      sendToSalesCta: 'Send Estimate to HiFeed Sales',
    },
    stories: {
      badge: 'Field Testimonial',
      titleA: 'Real Farmers,',
      titleB: 'Proven Barn Results',
      subtitle: 'See how West Java cattle farmers cut feeding hours and costs after switching to HiFeed pellets.',
      quote:
        'HiFeed transformed my barn. Feed costs dropped 35%, my cattle finish the pellets eagerly, and I save 5 hours every single day.',
      farmerName: 'Pak Karim',
      farmerDesc: 'Cattle Farmer, West Java',
      resultBadge1: '-35% Feed Cost',
      resultBadge2: '5 Hours Saved Daily',
    },
    faq: {
      titleA: 'Common Questions for',
      titleB: 'Buyers & Partners',
      subtitle: 'Straight answers on ordering feed samples, cattle adaptation, supply scale, and carbon collaboration.',
      questions: [
        {
          question: 'How long does it take for cattle to adapt to HiFeed complete pellets?',
          answer:
            'Most herds adapt within 3 to 7 days by gradually mixing HiFeed pellets alongside existing forage before transitioning to full complete feed rations.',
        },
        {
          question: 'Do I still need to chop fresh grass or add extra concentrates?',
          answer:
            'No. HiFeed Complete Feed Pellets (KOPT 1-1) already combine Indigofera forage fiber, energy, and balanced minerals in one ready-to-serve format, eliminating 4-6 hours of daily manual prep.',
        },
        {
          question: 'What is the minimum order quantity and delivery coverage?',
          answer:
            'Trial sample orders start from small farm batches in West Java and Jabodetabek, with scheduled bulk pallet delivery available across Java for feedlots and cooperatives.',
        },
        {
          question: 'How does HiFeed reduce cattle methane emissions?',
          answer:
            'Our Indigofera-based formula improves rumen digestibility and reduces enteric fermentation waste. Our internal MRV methodology compares FAO GLEAM Southeast Asia baseline (1.01 tCO2e/cow/year) against our distributed formula (0.597 tCO2e/cow/year).',
        },
        {
          question: 'Are HiFeed carbon abatement figures already third-party verified?',
          answer:
            'Not yet. All figures on our live /mrv dashboard are transparent internal measurements from feed distribution, raw material offtake, and carbon bank plots preparing for external audit.',
        },
        {
          question: 'How can corporations, cooperatives, or investors collaborate with HiFeed?',
          answer:
            'Use the Collaboration tab below to discuss bulk feedlot supply, cooperative distribution, Scope 3 livestock carbon insetting, or research and impact investment partnerships.',
        },
      ],
    },
    consultation: {
      title: 'Order Feed or Partner with HiFeed',
      subtitle: 'Choose your track below. Our team responds quickly via WhatsApp or email with sample pricing or partnership decks.',
      tabBuy: 'Order Sample & Feed',
      tabCollab: 'Collaborate & ESG Partner',
      name: 'Full Name',
      whatsapp: 'WhatsApp Number',
      email: 'Work Email',
      farmName: 'Farm or Feedlot Name',
      organization: 'Company, Cooperative, or Institution',
      location: 'City / Regency',
      herdSize: 'Herd Size (number of cattle, optional)',
      feedType: 'Current Feed Used (optional)',
      dailyFeed: 'Current Daily Intake per Cow in kg (optional)',
      partnershipType: 'Collaboration Focus',
      partnershipFeedlot: 'Commercial Feedlot Supply',
      partnershipCoop: 'Cooperative / Distributor Network',
      partnershipCarbon: 'Corporate Carbon Insetting / ESG',
      partnershipInvest: 'Impact Investment / Research',
      partnershipOther: 'Other Strategic Partnership',
      message: 'Brief Notes or Goals (optional)',
      submit: 'Request Sample via WhatsApp',
      submitCollab: 'Submit Partnership Inquiry',
      requiredAlert: 'Please check the highlighted fields below.',
      simulationAttachedLabel: 'Simulator estimate attached',
      successTitle: 'Request received by the HiFeed team.',
      successDesc: 'WhatsApp has been prepared with your details. You can also reopen the chat or email us directly below.',
      openWhatsappAgain: 'Open WhatsApp Chat',
      emailFallback: 'Email partnership@hifeed.co',
    },
    footer: {
      about:
        'Climate-tech cattle nutrition pioneering carbon-negative complete feed pellets and transparent livestock MRV in Southeast Asia.',
      addressTitle: 'Headquarters',
      company: 'FeedX Pte Ltd / PT HiFeed Climate Tech Ventures',
      address: '33A Pagoda St, Singapore 059192 | Jl. K.H. Ahmad Dahlan No. 20, Bandung 40262',
      copyright: 'All rights reserved.',
      solutionsMenu: 'Explore',
      feedTech: 'Pellet Formula',
      costReduction: 'Savings Simulator',
      carbonImpact: 'Live Carbon MRV',
      successStories: 'Farmer Stories',
      supportMenu: 'Company & Legal',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      contact: 'Consultation & Partnership',
      partnersTitle: 'Backed & Trusted by Agri-Innovation Partners',
      partnersDesc: 'Supported by leading climate venture, university, cooperative, and government partners.',
    },
    legal: {
      backHome: 'Back to HiFeed Home',
      lastUpdated: 'Last updated: December 2026',
      privacyTitle: 'Privacy Policy',
      privacyIntro:
        'PT HiFeed Climate Tech Ventures and FeedX Pte Ltd ("HiFeed") respect your privacy. This policy explains how we handle information submitted through hifeed.co.',
      privacyCollectTitle: '1. Information We Collect',
      privacyCollectBody:
        'When you submit a consultation or partnership form, we collect the contact details you provide (name, WhatsApp number, optional work email, farm or organization name, location, and optional herd details). Anonymous web analytics measure aggregate traffic and button clicks without sending personal identifiers.',
      privacyUseTitle: '2. How We Use Information',
      privacyUseBody:
        'Your inquiry is forwarded securely to our internal sales or partnership team so we can prepare sample quotes, nutrition guidance, or collaboration proposals. We never sell your contact details to third parties.',
      privacyRetentionTitle: '3. Storage & Deletion Requests',
      privacyRetentionBody:
        'Form drafts may be cached locally in your own browser for convenience and can be cleared anytime. To request updates or deletion of submitted inquiries, contact partnership@hifeed.co.',
      termsTitle: 'Terms of Service',
      termsIntro:
        'By accessing hifeed.co, you agree to these terms governing use of our website, savings simulator, and public MRV reporting pages.',
      termsEstimateTitle: '1. Savings & Nutrition Estimates',
      termsEstimateBody:
        'Figures generated by the online ROI and methane simulator are indicative estimates based on typical farm parameters and HiFeed internal measurements. Actual farm performance varies by cattle breed, health, and management.',
      termsMrvTitle: '2. Carbon MRV Disclosures',
      termsMrvBody:
        'Carbon abatement metrics shown on hifeed.co and hifeed.co/mrv reflect internal HiFeed measurement workbooks and are explicitly disclosed as unaudited until third-party validation is completed.',
      termsContactTitle: '3. Commercial Agreements',
      termsContactBody:
        'Final pricing, delivery schedules, and partnership obligations are governed solely by written commercial quotations or signed agreements with PT HiFeed Climate Tech Ventures or FeedX Pte Ltd.',
    },
  },
  id: {
    meta: {
      title: 'HiFeed | Pelet Pakan Sapi Lengkap, Hemat 30% & Rendah Metana',
      description:
        'Pelet pakan sapi lengkap berbasis Indigofera dari HiFeed. Hemat biaya pakan 30%, pangkas 4-6 jam kerja harian, dan kurangi emisi metana hingga 50% secara terukur.',
      ogImageAlt: 'Pelet Pakan Sapi Lengkap HiFeed KOPT 1-1 untuk peternakan berkelanjutan',
    },
    nav: {
      challenges: 'Masalah',
      solution: 'Formula',
      benefits: 'Manfaat',
      simulator: 'Simulasi',
      palatability: 'Bukti',
      stories: 'Kisah',
      mrv: 'MRV',
      careers: 'Karier',
      consultationCta: 'Mulai Konsultasi',
      language: 'Bahasa',
      investorsCta: 'Lihat Laporan MRV',
    },
    hero: {
      badge: 'Formula Complete Feed Berbasis Indigofera',
      title: 'Satu Pelet. Metana Turun {highlight}, Profit Naik.',
      highlight: '50%',
      subtitle: 'Nutrisi presisi untuk sapi lebih sehat, hemat biaya, dan menuju Net-Zero.',
      description:
        'Pelet pakan lengkap dari tanaman Indigofera penyerap karbon dan mineral seimbang. Pangkas biaya pakan 30% dan tekan emisi metana secara terukur di MRV.',
      primaryCta: 'Mulai Konsultasi',
      secondaryCta: 'Lihat Data MRV',
      formulaLayers: [
        {
          id: 'indigofera',
          label: 'Serat Daun Indigofera',
          metric: '20 tCO2e/ha/thn',
          detail: 'Hijauan leguminosa tinggi protein yang aktif menyerap karbon ke akar dan tanah kebun.',
        },
        {
          id: 'energy',
          label: 'Butiran Energi Alami',
          metric: 'Hemat Biaya 30%',
          detail: 'Nutrisi Complete Feed siap santap, menghilangkan 4-6 jam ngarit dan pencampuran harian.',
        },
        {
          id: 'methane',
          label: 'Inti Mineral Anti-Metana',
          metric: 'Hingga -50% CH4',
          detail: 'Dirancang menekan fermentasi metana enterik dari 1,01 menjadi 0,597 tCO2e per sapi per tahun.',
        },
      ],
    },
    challenges: {
      badge: 'Realitas Peternakan',
      titleA: 'Mengapa Pakan Konvensional',
      titleB: 'Menggerus Margin Kandang',
      subtitle: 'Ketergantungan pada rumput segar dan racikan manual membuat peternak rentan terhadap lonjakan biaya, tenaga kerja, dan emisi metana.',
      card1Title: 'Biaya Pakan Terus Naik',
      card1Desc: 'Pakan menyedot 60-70% biaya operasional kandang, dengan kenaikan harga bahan baku 15-20% tiap tahun.',
      card2Title: 'Operasional Padat Tenaga',
      card2Desc: 'Ngarit, mencacah, dan mencampur pakan manual menghabiskan 4-6 jam kerja produktif setiap hari.',
      card3Title: 'Pasokan Rentan Kemarau',
      card3Desc: 'Kelangkaan hijauan musiman dan nutrisi tidak konsisten memicu penurunan bobot dan produksi 20-30%.',
      card4Title: 'Tekanan Emisi Metana & Karbon',
      card4Desc: 'Fermentasi metana enterik membuang energi pakan sekaligus menutup akses ke pasar daging hijau dan karbon.',
    },
    solution: {
      badge: 'Formula Karbon-Negatif',
      titleA: 'Dari Carbon Bank',
      titleB: 'Menuju Ternak Net-Zero',
      subtitle: 'Setiap kilogram pelet HiFeed KOPT 1-1 menghubungkan kebun Indigofera penyerap karbon langsung ke efisiensi rumen dan profit peternak.',
      card1Title: 'Budidaya Penyerap Karbon',
      card1Desc: 'Kebun Indigofera dan Hybrid Napier di stasiun Carbon Bank kami aktif mengikat karbon tanah dan biomassa akar sejak hulu.',
      card2Title: 'Sains Formula Penekan Metana',
      card2Desc: 'Keseimbangan protein tercerna, energi alami, dan mineral menekan hilangnya energi menjadi gas metana sehingga bobot sapi naik optimal.',
      card3Title: 'Praktis & Terlacak di MRV',
      card3Desc: 'Pelet kering siap pakai memangkas 30% biaya pakan dan otomatis tercatat dalam sistem akuntansi karbon MRV HiFeed.',
      stages: [
        {
          step: '01',
          tag: 'Hulu Carbon Bank',
          title: 'Kebun Indigofera & Hybrid Napier Regeneratif',
          description:
            'HiFeed membudidayakan dan menyerap panen leguminosa tropis tinggi protein dari lahan terukur, mengikat karbon di biomassa akar dan tanah vulkanis.',
          metricValue: '213,3 tCO2e',
          metricLabel: 'Serapan Carbon Bank tercatat di lahan 7,23 ha',
        },
        {
          step: '02',
          tag: 'Sains Rumen & Formula',
          title: 'Dirancang Menekan Metana Enterik',
          description:
            'Alih-alih membuang energi pakan sebagai gas metana, formula lengkap kami mengefisienkan fermentasi rumen sambil menjaga nafsu makan tetap tinggi.',
          metricValue: '0,597 tCO2e',
          metricLabel: 'Faktor enterik HiFeed vs 1,01 baseline FAO Asia Tenggara',
        },
        {
          step: '03',
          tag: 'Bukti Kandang & MRV',
          title: 'Ternak Lebih Sehat, Dampak Terlacak',
          description:
            'Sapi cepat beradaptasi dan lahap makan. Peternak hemat hingga 5 jam kerja harian, sementara mitra korporasi memperoleh data Carbon Insetting transparan.',
          metricValue: '263,0 tCO2e',
          metricLabel: 'Total abatement tercatat di workbook MRV aktif',
        },
      ],
      entericCompareTitle: 'Perbandingan Emisi Metana Enterik (Baseline FAO vs Formula HiFeed)',
      entericBaselineLabel: 'Pakan Konvensional (Baseline FAO)',
      entericProjectLabel: 'Formula Complete Feed HiFeed',
      entericUnit: 'tCO2e / sapi / tahun',
      entericNote: 'Konstanta akuntansi MRV internal HiFeed (belum diaudit pihak ketiga). Metodologi terbuka di /mrv.',
    },
    benefits: {
      badge: 'Keunggulan Operasional',
      titleA: 'Dirancang untuk Profit',
      titleB: 'Kandang Harian',
      subtitle: 'Enam keunggulan terukur yang langsung terasa untuk peternak rakyat maupun feedlot komersial.',
      items: [
        {
          emoji: 'clock',
          title: 'Tanpa Ngarit & Racik Manual',
          description: 'Pangkas 4-6 jam kerja persiapan pakan harian. Tinggal tuang pelet lengkap siap santap.',
        },
        {
          emoji: 'sparkles',
          title: 'Palatabilitas Tinggi (+25% Asupan)',
          description: 'Aroma segar Indigofera dan tekstur pelet padat disukai sapi, minim sisa pakan di palungan.',
        },
        {
          emoji: 'trending-down',
          title: 'Hemat Biaya Pakan 30%',
          description: 'Nutrisi padat seimbang menggantikan konsentrat mahal dan suplemen tambahan terpisah.',
        },
        {
          emoji: 'truck',
          title: 'Logistik 40% Lebih Ringkas',
          description: 'Karung pelet kering hemat ruang gudang, ongkos angkut lebih rendah, dan aman saat musim kemarau.',
        },
        {
          emoji: 'activity',
          title: 'Pertumbuhan Bobot Konsisten',
          description: 'Formulasi terstandar menjaga asupan nutrisi seragam di setiap siklus penggemukan maupun perah.',
        },
        {
          emoji: 'shield-check',
          title: 'Siap Carbon Insetting & MRV',
          description: 'Distribusi pakan dan stok karbon tercatat sistematis untuk kebutuhan ESG korporasi dan pasar karbon.',
        },
      ],
    },
    palatability: {
      badge: 'Bukti di Palungan',
      title: 'Sapi Lahap Menghabiskan Pelet HiFeed',
      subtitle: 'Pertanyaan pertama setiap peternak: apakah sapi mau makan pelet kering? Lihat langsung respon ternak saat jam makan.',
      description:
        'Dipress dengan tekstur pas dan aroma alami Indigofera, pelet KOPT 1-1 langsung disukai sapi tanpa perlu dibasahi atau dicampur aditif tambahan.',
      fieldPhotoCaption: 'Foto lapangan asli: pelet hijau HiFeed, sapi makan di palungan, dan karung KOPT 1-1.',
      videoCaption: 'Sapi potong tropis Indonesia menyantap pelet lengkap HiFeed dengan lahap.',
    },
    impact: {
      badge: 'Data Karbon MRV Aktif',
      titleA: 'Dampak Terukur,',
      titleB: 'Bukan Sekadar Klaim',
      subtitle: 'Kami membuka angka akuntansi karbon internal kami secara transparan: reduksi metana enterik, offtake bahan baku, dan Carbon Bank.',
      missionTitle: 'Misi Kami',
      missionDesc:
        'Mengubah peternakan sapi lewat formula pakan karbon-negatif yang menaikkan pendapatan peternak sekaligus memotong emisi metana dari sumbernya.',
      visionTitle: 'Visi Kami',
      visionDesc:
        'Memimpin transisi peternakan Net-Zero terverifikasi di Asia Tenggara, menyatukan kesejahteraan peternak dengan aksi iklim korporasi.',
      mrvTitle: 'Rincian Pengurangan Karbon Tercatat',
      mrvDisclaimer: 'Angka berasal dari workbook akuntansi MRV internal HiFeed (update Juli 2026) dan belum diverifikasi pihak ketiga.',
      mrvCta: 'Buka Dashboard MRV',
      mrvReportCta: 'Lihat Laporan Investor',
      stats: [
        { value: '50%', label: 'Target Reduksi Metana' },
        { value: '30%', label: 'Hemat Biaya Pakan' },
        { value: '263 t', label: 'CO2e Tercatat MRV' },
        { value: '4-6 jam', label: 'Hemat Kerja Harian' },
      ],
    },
    simulator: {
      titleA: 'Simulasi Hemat Biaya',
      titleB: '& Pengurangan Metana',
      subtitle: 'Geser populasi sapi dan biaya pakan kandang Anda sekarang untuk melihat estimasi penghematan Rupiah serta emisi metana yang bisa ditekan.',
      herdLabel: 'Populasi Ternak',
      herdUnit: 'ekor sapi',
      costLabel: 'Biaya Pakan Saat Ini / Ekor / Hari',
      costUnit: '/ hari',
      hoursLabel: 'Waktu Persiapan Pakan Manual',
      hoursUnit: 'jam / hari',
      monthlySavingsLabel: 'Estimasi Hemat / Bulan',
      annualSavingsLabel: 'Estimasi Hemat / Tahun',
      hoursSavedLabel: 'Waktu Kerja Dihemat',
      hoursSavedUnit: 'jam / bulan',
      methaneAvoidedLabel: 'Estimasi Metana Dicegah',
      methaneAvoidedUnit: 'tCO2e / tahun',
      disclaimer:
        'Estimasi simulasi berbasis target efisiensi biaya pakan 30% dan konstanta enterik MRV HiFeed (0,413 tCO2e/sapi/thn, unaudited). Hasil aktual mengikuti jenis sapi dan pakan awal.',
      sendToSalesCta: 'Kirim Simulasi ke Tim Sales',
    },
    stories: {
      badge: 'Kisah Peternak',
      titleA: 'Peternak Asli,',
      titleB: 'Hasil Nyata di Kandang',
      subtitle: 'Pengalaman peternak sapi di Jawa Barat setelah beralih ke pelet lengkap HiFeed.',
      quote:
        'HiFeed benar-benar mengubah usaha saya. Biaya pakan turun 35%, sapi lahap makan peletnya, dan saya hemat 5 jam kerja setiap hari.',
      farmerName: 'Pak Karim',
      farmerDesc: 'Peternak Sapi Modern, Jawa Barat',
      resultBadge1: 'Biaya Turun 35%',
      resultBadge2: 'Hemat 5 Jam / Hari',
    },
    faq: {
      titleA: 'Pertanyaan Umum',
      titleB: 'Pembeli & Mitra',
      subtitle: 'Jawaban singkat seputar pembelian sample pakan, adaptasi sapi, pengiriman, hingga peluang kolaborasi karbon.',
      questions: [
        {
          question: 'Berapa lama sapi beradaptasi dengan pelet lengkap HiFeed?',
          answer:
            'Umumnya sapi beradaptasi dalam 3 hingga 7 hari dengan mencampurkan pelet HiFeed secara bertahap bersama pakan lama sebelum beralih penuh ke Complete Feed.',
        },
        {
          question: 'Apakah masih perlu ngarit rumput segar atau tambah konsentrat lain?',
          answer:
            'Tidak perlu. Pelet Complete Feed HiFeed (KOPT 1-1) sudah menyatukan serat hijauan Indigofera, energi, dan mineral seimbang dalam satu produk siap tuang, menghemat 4-6 jam kerja harian.',
        },
        {
          question: 'Berapa minimal order dan wilayah pengirimannya?',
          answer:
            'Pembelian sample uji coba tersedia mulai skala kandang kecil di Jawa Barat dan Jabodetabek, serta pengiriman palet rutin skala besar ke seluruh Pulau Jawa untuk feedlot dan koperasi.',
        },
        {
          question: 'Bagaimana formula HiFeed bisa mengurangi emisi metana sapi?',
          answer:
            'Formula berbasis Indigofera meningkatkan kecernaan rumen sehingga energi pakan tidak terbuang sebagai gas metana. Di sistem MRV internal kami, faktor emisi turun dari baseline FAO Asia Tenggara 1,01 menjadi 0,597 tCO2e/ekor/tahun.',
        },
        {
          question: 'Apakah angka pengurangan karbon di dashboard MRV sudah diaudit pihak ketiga?',
          answer:
            'Belum. Seluruh data pada halaman /mrv adalah pengukuran akuntansi internal HiFeed yang dipublikasikan secara terbuka sambil mempersiapkan verifikasi auditor independen.',
        },
        {
          question: 'Bagaimana korporasi, koperasi, atau investor bisa berkolaborasi dengan HiFeed?',
          answer:
            'Pilih tab Kolaborasi & Kemitraan di bawah untuk mendiskusikan pasokan feedlot, kemitraan koperasi/distributor, program Carbon Insetting (Scope 3), atau riset dan investasi dampak.',
        },
      ],
    },
    consultation: {
      title: 'Pesan Sample Pakan atau Kolaborasi',
      subtitle: 'Pilih jalur kebutuhan Anda. Tim HiFeed siap merespons cepat via WhatsApp maupun email dengan penawaran atau deck kemitraan.',
      tabBuy: 'Beli & Sample Pakan',
      tabCollab: 'Kolaborasi & Mitra ESG',
      name: 'Nama Lengkap',
      whatsapp: 'Nomor WhatsApp',
      email: 'Email Kerja',
      farmName: 'Nama Peternakan / Feedlot',
      organization: 'Nama Perusahaan, Koperasi, atau Institusi',
      location: 'Kota / Kabupaten',
      herdSize: 'Populasi Ternak (jumlah ekor, opsional)',
      feedType: 'Jenis Pakan Saat Ini (opsional)',
      dailyFeed: 'Konsumsi Pakan per Sapi/Hari dalam kg (opsional)',
      partnershipType: 'Fokus Kolaborasi',
      partnershipFeedlot: 'Pasokan Feedlot Komersial',
      partnershipCoop: 'Jaringan Koperasi / Distributor',
      partnershipCarbon: 'Corporate Carbon Insetting / ESG',
      partnershipInvest: 'Investasi Dampak / Riset',
      partnershipOther: 'Kemitraan Strategis Lainnya',
      message: 'Catatan Singkat atau Kebutuhan (opsional)',
      submit: 'Pesan Sample via WhatsApp',
      submitCollab: 'Kirim Pengajuan Kolaborasi',
      requiredAlert: 'Mohon periksa kolom yang ditandai di bawah ini.',
      simulationAttachedLabel: 'Estimasi simulasi terlampir',
      successTitle: 'Permintaan Anda sudah diterima tim HiFeed.',
      successDesc: 'Pesan WhatsApp sudah disiapkan dengan data Anda. Anda juga bisa membuka ulang chat atau menghubungi email kami di bawah.',
      openWhatsappAgain: 'Buka Chat WhatsApp',
      emailFallback: 'Email partnership@hifeed.co',
    },
    footer: {
      about:
        'Perusahaan climate-tech nutrisi ternak yang memelopori pelet pakan sapi lengkap karbon-negatif dan sistem MRV transparan di Asia Tenggara.',
      addressTitle: 'Kantor',
      company: 'PT HiFeed Climate Tech Ventures',
      address: 'Jl. K.H. Ahmad Dahlan No. 20, Malabar, Lengkong, Bandung, Jawa Barat 40262',
      copyright: 'Hak cipta dilindungi.',
      solutionsMenu: 'Jelajahi',
      feedTech: 'Formula Pelet',
      costReduction: 'Simulasi Hemat',
      carbonImpact: 'Data Karbon MRV',
      successStories: 'Kisah Peternak',
      supportMenu: 'Perusahaan & Legal',
      privacyPolicy: 'Kebijakan Privasi',
      termsOfService: 'Syarat Layanan',
      contact: 'Konsultasi & Kolaborasi',
      partnersTitle: 'Didukung & Dipercaya Mitra Inovasi Agrikultur',
      partnersDesc: 'Bekerja sama dengan mitra venture iklim, universitas, koperasi, dan instansi pemerintah terkemuka.',
    },
    legal: {
      backHome: 'Kembali ke Beranda HiFeed',
      lastUpdated: 'Pembaruan terakhir: Desember 2026',
      privacyTitle: 'Kebijakan Privasi',
      privacyIntro:
        'PT HiFeed Climate Tech Ventures dan FeedX Pte Ltd ("HiFeed") menghormati privasi Anda. Kebijakan ini menjelaskan cara kami mengelola informasi yang dikirim melalui hifeed.co.',
      privacyCollectTitle: '1. Informasi yang Kami Kumpulkan',
      privacyCollectBody:
        'Saat Anda mengirim formulir konsultasi atau kolaborasi, kami menerima data yang Anda isi secara sukarela (nama, nomor WhatsApp, email kerja opsional, nama peternakan atau institusi, lokasi, serta detail ternak opsional). Analitik situs hanya mencatat trafik dan klik tombol secara anonim tanpa data pribadi.',
      privacyUseTitle: '2. Penggunaan Informasi',
      privacyUseBody:
        'Permintaan Anda diteruskan secara aman ke tim sales atau kemitraan internal HiFeed untuk menyiapkan penawaran sample pakan, konsultasi nutrisi, atau proposal kerja sama. Kami tidak pernah menjual data kontak Anda kepada pihak ketiga.',
      privacyRetentionTitle: '3. Penyimpanan & Penghapusan Data',
      privacyRetentionBody:
        'Draf formulir dapat tersimpan sementara di browser perangkat Anda untuk kenyamanan dan bisa dihapus kapan saja. Untuk permintaan pembaruan atau penghapusan data, hubungi partnership@hifeed.co.',
      termsTitle: 'Syarat Layanan',
      termsIntro:
        'Dengan mengakses hifeed.co, Anda menyetujui ketentuan penggunaan situs, simulator penghematan, serta halaman laporan MRV publik kami.',
      termsEstimateTitle: '1. Estimasi Simulasi & Nutrisi',
      termsEstimateBody:
        'Angka pada kalkulator penghematan dan reduksi metana bersifat simulasi indikatif berbasis parameter kandang rata-rata dan pengukuran internal HiFeed. Hasil aktual dapat berbeda sesuai jenis sapi, kesehatan ternak, dan manajemen pakan.',
      termsMrvTitle: '2. Keterbukaan Data MRV Karbon',
      termsMrvBody:
        'Metrik abatement karbon di hifeed.co dan hifeed.co/mrv bersumber dari workbook pengukuran internal HiFeed dan secara eksplisit berstatus belum diaudit pihak ketiga sampai proses verifikasi independen selesai.',
      termsContactTitle: '3. Perjanjian Komersial',
      termsContactBody:
        'Harga final, jadwal pengiriman, dan komitmen kemitraan diatur sepenuhnya melalui penawaran tertulis resmi atau perjanjian bersama PT HiFeed Climate Tech Ventures maupun FeedX Pte Ltd.',
    },
  },
};
