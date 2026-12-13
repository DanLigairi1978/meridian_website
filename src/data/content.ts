export type Language = 'en' | 'fj';
export type InquiryTab = 'donor' | 'msme' | 'digital';

export interface TelemetryMetric {
  value: string;
  label: string;
  formalLabel: string;
}

export interface BilingualStrings {
  nav: {
    home: string;
    capabilities: string;
    trackRecord: string;
    teamContact: string;
    profileCta: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subhead: string;
    ctaMsme: string;
    ctaDonor: string;
  };
  intro: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: string;
  };
  homeDirectory: {
    eyebrow: string;
    heading: string;
    cards: Array<{
      to: string;
      icon: 'layers' | 'compass' | 'users';
      eyebrow: string;
      title: string;
      description: string;
      cta: string;
    }>;
  };
  banners: {
    capabilitiesEyebrow: string;
    capabilitiesTitle: string;
    capabilitiesSubtitle: string;
    trackEyebrow: string;
    trackTitle: string;
    trackSubtitle: string;
    teamEyebrow: string;
    teamTitle: string;
    teamSubtitle: string;
  };
  sections: {
    platformsEyebrow: string;
    platformsHeading: string;
    platformsBody: string;
    contactEyebrow: string;
    contactHeading: string;
    contactSubhead: string;
    englishDetailsNote: string;
  };
  capabilitiesCta: {
    eyebrow: string;
    heading: string;
  };
  contact: {
    stepLabel: string;
    tabs: Record<InquiryTab, string>;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    orgLabels: Record<InquiryTab, string>;
    orgPlaceholders: Record<InquiryTab, string>;
    donorScopeLabel: string;
    donorScopePlaceholder: string;
    msmeChecklistLegend: string;
    msmeChecklistOptions: readonly string[];
    digitalPlatformLabel: string;
    digitalPlatformOptions: Array<{ value: string; label: string }>;
    notesLabel: string;
    notesPlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
    errorMissingName: string;
    errorMissingOrgDonor: string;
    errorMissingOrgLocal: string;
    errorSendFailed: string;
    successTitlePrefix: string;
    successBodyLead: string;
    successBodyMid: string;
    successBodyWhatsapp: string;
    sendAnotherLabel: string;
    phoneHeading: string;
    emailHeading: string;
    hqHeading: string;
    coverageHeading: string;
    socialHeading: string;
    bilingualCardHeading: string;
    bilingualCardBody: string;
    mapTitle: string;
    openMapsLabel: string;
    selectProvinceLabel: string;
  };
}

export const BILINGUAL_COPY: Record<Language, BilingualStrings> = {
  en: {
    nav: {
      home: 'Home',
      capabilities: 'What We Do',
      trackRecord: 'Our Work',
      teamContact: 'Team & Talk',
      profileCta: 'Capability Profile (PDF)',
    },
    hero: {
      eyebrow: 'BASED IN VANUA LEVU · WORKING ACROSS NORTHERN FIJI',
      headline: 'Good local businesses, built to last.',
      subhead:
        'We help village co-ops, family businesses, drivers, and tour hosts get registered, grant-ready, and online — without needing outside help to stay running.',
      ctaMsme: 'Get Your Business Ready',
      ctaDonor: 'Partner on a Program',
    },
    intro: {
      eyebrow: 'BASED IN CAKAUDROVE',
      heading: 'Right here in Cakaudrove. Working side by side.',
      body: 'From our base at the Youth Dream Center in Nabalebale, we sit down with local owners in English and iTaukei to sort books, registration papers, hospitality, and websites.',
      cta: 'See Our Work',
    },
    homeDirectory: {
      eyebrow: 'START HERE',
      heading: 'How we work, what we’ve built, and who you’ll meet.',
      cards: [
        {
          to: '/capabilities',
          icon: 'layers',
          eyebrow: '6 WAYS WE HELP',
          title: 'What We Do',
          description:
            'Money and grants, websites, tour guiding, food safety, hosting, and cyclone readiness — all hands-on.',
          cta: 'See how we help',
        },
        {
          to: '/track-record',
          icon: 'compass',
          eyebrow: 'OUR WORK & TOOLS',
          title: 'Proven Wins, Vualiku XP & Volau',
          description:
            '50+ grant applications, 139 villages with SVTC, LTA permits, plus our local booking and moon-calendar apps.',
          cta: 'View our work',
        },
        {
          to: '/contact',
          icon: 'users',
          eyebrow: 'OUR TEAM & CONTACT',
          title: 'Meet the Team & Talk to Us',
          description:
            'Meet our 6 local directors, trainers, and tech advisors — or drop a note straight to our Nabalebale office.',
          cta: 'Meet the team',
        },
      ],
    },
    banners: {
      capabilitiesEyebrow: '6 WAYS WE HELP',
      capabilitiesTitle: 'Practical support for local businesses.',
      capabilitiesSubtitle:
        'Hands-on workshops in English and iTaukei, clear workbooks, and finished papers you keep and run yourself.',
      trackEyebrow: 'WORK WE’RE PROUD OF',
      trackTitle: 'Our Work & Local Tools',
      trackSubtitle:
        'Real permits signed, grants won, books sorted, and local apps built for Northern Fiji’s mobile networks.',
      teamEyebrow: 'OUR PEOPLE',
      teamTitle: 'Meet the Team & Talk to Us',
      teamSubtitle:
        'Six people who know Vanua Levu inside out. Reach us online, by phone, or at the Youth Dream Center in Nabalebale.',
    },
    sections: {
      platformsEyebrow: 'LOCAL TOOLS WE BUILT',
      platformsHeading: 'Websites and apps built for rural connections.',
      platformsBody:
        'Instead of locking local operators into costly overseas software, we build fast, offline-ready tools that communities own and update themselves.',
      contactEyebrow: 'TALK TO US',
      contactHeading: 'Bula — let’s talk about your business or program.',
      contactSubhead:
        'Pick the option that fits you best and our Cakaudrove team will get right back to you.',
      englishDetailsNote:
        'All on-site workshops and clinics are delivered in both English and iTaukei.',
    },
    capabilitiesCta: {
      eyebrow: 'READY WHEN YOU ARE',
      heading: 'Want help with grants, registration, or a local training program?',
    },
    contact: {
      stepLabel: 'Step 1 · Who are we chatting with?',
      tabs: {
        donor: 'Ministries & Donors',
        msme: 'Small Business / Co-op',
        digital: 'Websites & Digital Tools',
      },
      nameLabel: 'Your Name *',
      namePlaceholder: 'e.g. Mereoni Ratu',
      contactLabel: 'Phone, WhatsApp, or Email *',
      contactPlaceholder: '+679 ... or name@org.fj',
      orgLabels: {
        donor: 'Ministry, NGO, or Partner Name *',
        msme: 'Business, Co-op, or Village Group *',
        digital: 'Business or Organization Name *',
      },
      orgPlaceholders: {
        donor: 'e.g. Ministry of Tourism / Development Partner',
        msme: 'e.g. Wailevu Eco-Tours Cooperative',
        digital: 'e.g. Savusavu Community Lodge / NGO',
      },
      donorScopeLabel: 'Program Scope & Target Timeline',
      donorScopePlaceholder: 'e.g. Q3 Cakaudrove MSME Grant Cohort (25 businesses)',
      msmeChecklistLegend: 'What do you need help with? (Tick all that fit)',
      msmeChecklistOptions: [
        'Register my business (ROC / FRCS)',
        'Business plan or grant',
        'Website or bookings',
        'Hospitality & tour training',
      ],
      digitalPlatformLabel: 'What would you like to build?',
      digitalPlatformOptions: [
        {
          value: 'Self-Managed Website',
          label: 'A website we can update ourselves (zero ongoing dev fees)',
        },
        {
          value: 'Vualiku XP Listing',
          label: 'Join Vualiku XP eco-tourism directory & bookings',
        },
        {
          value: 'Volau or Custom App',
          label: 'Volau seasonal integration or custom local app',
        },
      ],
      notesLabel: 'Where are you based & how can we help?',
      notesPlaceholder: 'Tell us your village or town, grant deadline, or questions...',
      submitLabel: 'Send Message',
      submittingLabel: 'Sending...',
      errorMissingName: 'Please add your name and a phone, WhatsApp, or email so we can reply.',
      errorMissingOrgDonor: 'Please add your ministry, NGO, or partner name.',
      errorMissingOrgLocal: 'Please add your business, co-op, or community name.',
      errorSendFailed:
        "We couldn't send your message automatically right now. Please try again or email projects@meridiansolutionsfiji.com directly.",
      successTitlePrefix: 'Message Sent',
      successBodyLead: 'Vinaka vakalevu,',
      successBodyMid: 'We’ve got your message and someone from our team will be in touch soon.',
      successBodyWhatsapp: 'Need a quicker reply? Message us on WhatsApp at',
      sendAnotherLabel: 'Send Another Message',
      phoneHeading: 'Call or WhatsApp Us',
      emailHeading: 'Drop Us an Email',
      hqHeading: 'Our Office',
      coverageHeading: 'Where We Work',
      socialHeading: 'Follow Us',
      bilingualCardHeading: 'English & iTaukei',
      bilingualCardBody:
        'Every workshop, registration clinic, and workbook is run in both English and iTaukei across Vanua Levu.',
      mapTitle: 'Vanua Levu Service Map · Northern Division, Fiji',
      openMapsLabel: 'Open in Google Maps',
      selectProvinceLabel: 'Tap a province to see our focus',
    },
  },
  fj: {
    nav: {
      home: 'Vale',
      capabilities: 'Na Veiqaravi',
      trackRecord: 'Noda Cakacaka',
      teamContact: 'Timi & Veitaratara',
      profileCta: 'iTukutuku ni Kabani (PDF)',
    },
    hero: {
      eyebrow: 'E VANUA LEVU · VEIQARAVI E NA VUALIKU KEI VITI',
      headline: 'Bisinisi vakoro vinaka, tara me tudei.',
      subhead:
        'Keitou vukei ira na soqosoqo vakoro, bisinisi vakavuvale, dauveivakalele, kei na saravanua mera rejisita, vakarau ki na veivuke, ka tiko ena mona livaliva.',
      ctaMsme: 'Vakarautaka Nomu Bisinisi',
      ctaDonor: 'Cakacaka Vata ena Porokaramu',
    },
    intro: {
      eyebrow: 'E CAKAUDROVE NA NODA VALENIVOLAVOLA',
      heading: 'E ke e Cakaudrove. Eda cakacaka vata.',
      body: 'Mai na neitou valenivolavola ena Youth Dream Center e Nabalebale, keitou dabe vata kei ira na itaukei ni bisinisi ena vosa vaka-Viti kei na vaka-Valagi me vakavinakataki na ivola ni ilavo, rejisita, veiqaravi ni vulagi, kei na mataveilawa.',
      cta: 'Raica na Noda Cakacaka',
    },
    homeDirectory: {
      eyebrow: 'TEKIVU E KE',
      heading: 'Na noda veiqaravi, cakacaka sa rawati, kei na noda timi.',
      cards: [
        {
          to: '/capabilities',
          icon: 'layers',
          eyebrow: '6 NA SALA NI VEIVUKE',
          title: 'Na Veiqaravi',
          description:
            'iVola ni ilavo kei na veivuke, mataveilawa, saravanua, kakana savasava, veiqaravi ni vulagi, kei na taqomaki ni bisinisi.',
          cta: 'Raica na veiqaravi',
        },
        {
          to: '/track-record',
          icon: 'compass',
          eyebrow: 'NODA CAKACAKA & PAROKARAMU',
          title: 'Cakacaka sa Rawati, Vualiku XP & Volau',
          description:
            '50+ na kerekere ni veivuke, 139 na veikoro vata kei SVTC, laiseni ni motoka, Vualiku XP kei na kaleda vaka-Viti ni Volau.',
          cta: 'Raica na cakacaka',
        },
        {
          to: '/contact',
          icon: 'users',
          eyebrow: 'TIMI KEI NA VEITARATARA',
          title: 'Sota kei na Timi & Veitaratara',
          description:
            'Sota kei na 6 na noda iliuliu kei na dauveivakatavulici, se vakauta vakadodonu mai na nomuni itukutuku ki Nabalebale.',
          cta: 'Veitaratara mai',
        },
      ],
    },
    banners: {
      capabilitiesEyebrow: '6 NA SALA NI VEIVUKE',
      capabilitiesTitle: 'Veiqaravi rawarawa me baleta na bisinisi lalai.',
      capabilitiesSubtitle:
        'Vuli vaka-Viti kei na vaka-Valagi, ivola ni vuli rawarawa, kei na ivola vakadonui o ni lewa ga vakataki kemuni.',
      trackEyebrow: 'CAKACAKA EDA MARAUTAKA',
      trackTitle: 'Noda Cakacaka & Parokaramu',
      trackSubtitle:
        'Laiseni sa rawati, ilavo ni veivuke, ivola ni ilavo savasava, kei na parokaramu ni mona livaliva me baleti Vanua Levu.',
      teamEyebrow: 'O IRA NA NODA TIMI',
      teamTitle: 'Sota kei na Timi & Veitaratara',
      teamSubtitle:
        'E ono na noda tamata era kila vinaka na vanua o Vanua Levu. Veitaratara mai ena talevoni, mona livaliva, se mai Nabalebale.',
    },
    sections: {
      platformsEyebrow: 'PAROKARAMU KEITOU TARA',
      platformsHeading: 'Mataveilawa kei na app e totolo ena veikoro.',
      platformsBody:
        'Me kua ni sau levu na parokaramu mai vanua tani, keitou tara na iyaya ni mona livaliva era rawarawa ka lewa ga na veikoro.',
      contactEyebrow: 'VEITARATARA MAI',
      contactHeading: 'Bula — mai veitalanoa me baleta na nomuni bisinisi.',
      contactSubhead:
        'Digia na tabana e veiganiti kei iko me rawa ni sauma totolo yani na neitou timi e Cakaudrove.',
      englishDetailsNote:
        'iVakasala: Na matailalai ni cakacaka kei na itukutuku ni timi e ra e volai tu ena vosa vaka-Valagi. Na noda vuli kece e vakayacori ena vosa vaka-Viti kei na vaka-Valagi.',
    },
    capabilitiesCta: {
      eyebrow: 'TEKIVU NIKUA',
      heading: 'Gadrevi na veivuke ena veivuke vakailavo, rejisita, se porokaramu ni vuli?',
    },
    contact: {
      stepLabel: 'iKalawa 1 · O cei eda veitalanoa tiko?',
      tabs: {
        donor: 'Matanitu & Veivuke',
        msme: 'Bisinisi Lalai / Soqosoqo',
        digital: 'Mataveilawa & App',
      },
      nameLabel: 'Nomu Yaca *',
      namePlaceholder: 'me vaka o Mereoni Ratu',
      contactLabel: 'Talevoni, WhatsApp, se iMeli *',
      contactPlaceholder: '+679 ... se yaca@org.fj',
      orgLabels: {
        donor: 'Yaca ni Tabana se Soqosoqo *',
        msme: 'Yaca ni Bisinisi, Soqosoqo, se Koro *',
        digital: 'Yaca ni Bisinisi se Soqosoqo *',
      },
      orgPlaceholders: {
        donor: 'me vaka na Ministry of Tourism',
        msme: 'me vaka na Wailevu Eco-Tours Cooperative',
        digital: 'me vaka na Savusavu Community Lodge',
      },
      donorScopeLabel: 'iTuvatuva ni Porokaramu & Gauna',
      donorScopePlaceholder: 'me vaka na vuli ni bisinisi e Cakaudrove (25 na bisinisi)',
      msmeChecklistLegend: 'Veivuke cava o gadreva? (Digia kece e veiganiti)',
      msmeChecklistOptions: [
        'Rejisita bisinisi (ROC / FRCS)',
        'iTuvatuva ni bisinisi se veivuke',
        'Mataveilawa se veitaratara ni vulagi',
        'Vuli ni veiqaravi ni vulagi & saravanua',
      ],
      digitalPlatformLabel: 'Cava o via tara?',
      digitalPlatformOptions: [
        {
          value: 'Self-Managed Website',
          label: 'Mataveilawa o lewa ga vakataki iko (sega ni saumi tiko vakavula)',
        },
        {
          value: 'Vualiku XP Listing',
          label: 'Curu ena Vualiku XP me baleta na saravanua',
        },
        {
          value: 'Volau or Custom App',
          label: 'Sema kei na Volau se tara e dua na app vou',
        },
      ],
      notesLabel: 'O tiko mai vei & veivuke cava o gadreva?',
      notesPlaceholder: 'Tukuna mai na nomu koro se taoni, siga ni kerekere, se taro...',
      submitLabel: 'Vakauta na iTukutuku',
      submittingLabel: 'Vakauta tiko...',
      errorMissingName: 'Yalovinaka vola na nomu yaca kei na talevoni, WhatsApp, se imeli.',
      errorMissingOrgDonor: 'Yalovinaka vola na yaca ni nomuni tabana se soqosoqo.',
      errorMissingOrgLocal: 'Yalovinaka vola na yaca ni nomuni bisinisi, soqosoqo, se koro.',
      errorSendFailed:
        'Sega ni rawa ni vakau na itukutuku ena gauna oqo. Tovolea tale se imeli vakadodonu ki na projects@meridiansolutionsfiji.com.',
      successTitlePrefix: 'Sa Vakau na iTukutuku',
      successBodyLead: 'Vinaka vakalevu,',
      successBodyMid: 'Sa tauri na nomuni itukutuku ka na qai qiri se volavola totolo yani na neitou timi.',
      successBodyWhatsapp: 'Kevaka e vakatotolotaki, vakauta mai e dua na WhatsApp ki na',
      sendAnotherLabel: 'Vakauta Tale e Dua',
      phoneHeading: 'Qiri se WhatsApp Mai',
      emailHeading: 'Vakauta Mai na iMeli',
      hqHeading: 'Noda Valenivolavola',
      coverageHeading: 'Vanua Eda Veiqaravi Kina',
      socialHeading: 'Muria na Noda iTukutuku',
      bilingualCardHeading: 'Vaka-Viti kei na Vaka-Valagi',
      bilingualCardBody:
        'Na noda vuli kece, veivuke ni rejisita, kei na ivola ni vuli e vakayacori ena vosa vaka-Viti kei na vaka-Valagi e Vanua Levu.',
      mapTitle: 'Mape ni Veiqaravi e Vanua Levu · Vualiku kei Viti',
      openMapsLabel: 'Dola ena Google Maps',
      selectProvinceLabel: 'Tabaka e dua na yasana mo raica na veiqaravi',
    },
  },
};

export const TELEMETRY_METRICS: Record<Language, TelemetryMetric[]> = {
  en: [
    {
      value: '50+',
      label: 'Local businesses prepped for grants',
      formalLabel: 'MSMEs Prepped for MTCA Grants',
    },
    {
      value: '139',
      label: 'Villages reached with SVTC',
      formalLabel: 'Villages Reached via SVTC',
    },
    {
      value: '3',
      label: 'Vanua Levu provinces served',
      formalLabel: 'Vanua Levu Provinces Covered',
    },
    {
      value: '2',
      label: 'Local platforms live',
      formalLabel: 'Digital Platforms Live',
    },
  ],
  fj: [
    {
      value: '50+',
      label: 'Bisinisi lalai vakarautaki ki na veivuke',
      formalLabel: 'MSMEs Prepped for MTCA Grants',
    },
    {
      value: '139',
      label: 'Veikoro eda yacova vata kei SVTC',
      formalLabel: 'Villages Reached via SVTC',
    },
    {
      value: '3',
      label: 'Yasana e Vanua Levu eda veiqaravi kina',
      formalLabel: 'Vanua Levu Provinces Covered',
    },
    {
      value: '2',
      label: 'Parokaramu vakatekinolaji sa dola tu',
      formalLabel: 'Digital Platforms Live',
    },
  ],
};

export interface CapabilityPillar {
  id: string;
  number: string;
  title: string;
  formalTitle: string;
  bullets: string[];
  walkaway: string;
  formalSummary: string;
  theme: 'sage' | 'white' | 'navy';
}

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'finance',
    number: '01',
    title: 'Money, Books & Grants',
    formalTitle: 'Financial Management & Access to Finance',
    bullets: [
      'Simple bookkeeping & honest pricing',
      'ROC, FRCS & LTA registration sorted',
      'Clear cash flow you can track each week',
    ],
    walkaway:
      'You walk away with a ready-to-submit business plan, a 12-month cashbook, and completed registration papers for grants and bank loans.',
    formalSummary:
      'Practical bookkeeping, cash-flow tracking, pricing strategy, ROC/FRCS/LTA statutory registration, and bankable business plans for grant and loan readiness.',
    theme: 'sage',
  },
  {
    id: 'marketing',
    number: '02',
    title: 'Marketing, Branding & Websites',
    formalTitle: 'Tourism Marketing, Branding & Self-Managed CMS',
    bullets: [
      'Clean logo, flyers & local story',
      'Website you can update yourself',
      'Zero ongoing developer fees',
    ],
    walkaway:
      'You walk away with a brand kit, a self-run website with handover training, and live listings on Vualiku XP and Volau.',
    formalSummary:
      'Brand identity, graphic design, digital storytelling, self-managed CMS websites (zero ongoing developer fees), and Vualiku XP & Volau onboarding.',
    theme: 'white',
  },
  {
    id: 'guiding',
    number: '03',
    title: 'Tour Guiding & Local Stories',
    formalTitle: 'Interpretive Tour Guiding & Heritage Storytelling',
    bullets: [
      'Nature & cultural guiding skills',
      'Seasonal & lunar heritage stories',
      'Safe trails & caring for the land',
    ],
    walkaway:
      'You walk away with a custom trail script, a visitor safety checklist, and a practical guiding workbook.',
    formalSummary:
      'Interpretive nature and cultural guiding, traditional seasonal and lunar heritage storytelling, visitor safety SOPs, and environmental stewardship.',
    theme: 'navy',
  },
  {
    id: 'food',
    number: '04',
    title: 'Food Safety & Local Menus',
    formalTitle: 'Food Handling, Hygiene & Menu Engineering',
    bullets: [
      'Clean commercial kitchen habits',
      'Safe food handling from farm to plate',
      'Priced menus using local produce',
    ],
    walkaway:
      'You walk away with a kitchen hygiene checklist, a costed local menu, and catering standards backed by 20 years in hospitality.',
    formalSummary:
      'Commercial kitchen hygiene, safe food handling protocols, costed farm-to-table menus, and catering standards backed by 20 years of operations.',
    theme: 'white',
  },
  {
    id: 'hospitality',
    number: '05',
    title: 'Hosting & Guest Care',
    formalTitle: 'Hospitality & Customer Service Standards',
    bullets: [
      'Warm welcomes & clear guest chats',
      'Clean rooms & smooth village stays',
      'Handling guest hiccups calmly',
    ],
    walkaway:
      'You walk away with a simple guest checklist, a housekeeping guide, and bilingual front-of-house habits.',
    formalSummary:
      'Guest experience mapping, cultural hosting standards, housekeeping audit protocols, and bilingual front-of-house service for boutique and village stays.',
    theme: 'sage',
  },
  {
    id: 'bcp',
    number: '06',
    title: 'Weather & Business Resilience',
    formalTitle: 'Business Continuity Planning (BCP) & Governance',
    bullets: [
      'Cyclone & bad-weather readiness',
      'Clear co-op rules & fair leadership',
      'Rainy-day savings & rural logistics',
    ],
    walkaway:
      'You walk away with a cyclone action plan, a clear co-op charter, and a simple reserve fund plan to keep going.',
    formalSummary:
      'Climate and cyclone BCP action plans, cooperative governance charters, rural transport logistics, and financial reserve frameworks.',
    theme: 'white',
  },
];

export const DELIVERY_PIPELINE: Array<{ step: string; label: string }> = [
  { step: '01', label: 'We visit you on site' },
  { step: '02', label: 'Hands-on bilingual workshop' },
  { step: '03', label: 'Papers & website built live' },
  { step: '04', label: 'We stay in touch to help' },
];

export interface TrackRecordCase {
  id: string;
  tag: string;
  title: string;
  summary: string;
  metric: string;
}

export const ADVISORY_CASES: TrackRecordCase[] = [
  {
    id: 'navualiku',
    tag: 'Grants & Finance',
    title: 'NaVualiku & MTCA Grants',
    summary:
      'Built business plans and books for Maroroya Falls and Lavena Coastal Walks Co-op (NaVualiku certified), and helped 50+ local businesses apply for MTCA MSME Grants.',
    metric: '50+ Businesses Prepped',
  },
  {
    id: 'svtc',
    tag: 'Women’s Enterprise',
    title: 'SVTC Women’s Network & Website',
    summary:
      'Worked with Na I Soqosoqo Vakamarama iTaukei Cakaudrove (15 districts, 139 villages) on registration and grants, and built the region’s first women’s NGO website they update themselves.',
    metric: '15 Districts · 139 Villages',
  },
  {
    id: 'transport',
    tag: 'Transport Licensing',
    title: 'Rural Taxis & LTA Permits',
    summary:
      'Sorted the licensing papers to win 4 Licensed Hire (LH) permits for Nabalebale Village, and prepared documentation and logistical support for Baleyaganikula Taxis & Transportation.',
    metric: '4 LH Permits Won',
  },
  {
    id: 'advisory',
    tag: 'Community Support',
    title: '5 Years Across Vanua Levu',
    summary:
      'Ongoing support in leadership, books, and tour setup for Waisali Nature Experience, Bavana Eco Tours, LOU Trusts, food vendors, and co-ops across all 3 provinces.',
    metric: '3 Provinces Served',
  },
];

export interface DigitalPlatform {
  id: string;
  badge: string;
  name: string;
  description: string;
  highlight: string;
}

export const DIGITAL_PLATFORMS: DigitalPlatform[] = [
  {
    id: 'vualiku-xp',
    badge: 'Works Offline',
    name: 'Vualiku XP',
    description:
      'An offline-ready Northern Fiji eco-tourism guide and booking platform connecting local hosts straight to travelers.',
    highlight: 'Built for rural Vanua Levu mobile networks',
  },
  {
    id: 'volau',
    badge: 'Moon & Seasons',
    name: 'Volau Platform & App',
    description:
      'The traditional Fijian seasonal and lunar calendar (built on SVTC / Marika Radua’s research) for farming, fishing, and travel planning.',
    highlight: 'Live Fijian moon phases, tides & seasonal guide',
  },
  {
    id: 'community-roots',
    badge: 'Community Support',
    name: 'Community Roots (nabalebalemc.org)',
    description:
      'Pro-bono website for Nabalebale Methodist Church alongside village trust setups and local digital workshops.',
    highlight: 'Free, community-run websites with no ongoing fees',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  roleTitle: string;
  specialty: string;
  bio: string;
  accent: 'sage' | 'ocean';
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'adriu',
    name: 'Adriu Bulisolevu',
    roleTitle: 'Co-Founder & Director',
    specialty: 'Finance, Grants & Business Plans',
    bio: 'Former Ministry of Finance specialist who helps local owners sort their books and build solid grant applications (SVTC, Maroroya Falls, Lavena).',
    accent: 'sage',
  },
  {
    id: 'miliseini',
    name: 'Miliseini Matai',
    roleTitle: 'Co-Founder & Director',
    specialty: 'Co-op Leadership & Fair Sharing',
    bio: 'Helps village groups and cooperatives set clear rules, share profits fairly, and keep community leaders accountable.',
    accent: 'ocean',
  },
  {
    id: 'daniel',
    name: 'Daniel Ganilau Ligairi',
    roleTitle: 'Co-Founder & Director',
    specialty: 'Branding, Websites & Tech',
    bio: '25+ years in IT and software plus 20 years in film and design. Builds easy-to-run websites, sorts licensing papers, and mentors teams online and on site.',
    accent: 'sage',
  },
  {
    id: 'jonetani',
    name: 'Jonetani Jioji',
    roleTitle: 'Lead Tech & AI Advisor',
    specialty: 'Cloud, Systems & AI',
    bio: '30+ years in IT from California — former AWS database engineer and IT manager at Campbell Soup. Guides our web platforms and AI tools.',
    accent: 'ocean',
  },
  {
    id: 'meli',
    name: 'Ratu Meli Rokotakala',
    roleTitle: 'Lead Hospitality Trainer',
    specialty: 'Kitchens, Menus & Hosting',
    bio: 'Runs Melis Artfeast Investment & Planters Accommodation with 20 years in hospitality, training teams in clean kitchens, local menus, and guest care.',
    accent: 'sage',
  },
  {
    id: 'lekima',
    name: 'Lekima Bureilobau',
    roleTitle: 'Lead Guiding & Nature Trainer',
    specialty: 'Nature Guiding & Cyclone Prep',
    bio: 'National Trust of Fiji ranger (Waisali & Sigatoka Sand Dunes), youth mentor, and local TC Yasa relief coordinator.',
    accent: 'ocean',
  },
];

export const CONTACT_DETAILS = {
  phoneDisplay: '+679 7630785',
  phoneHref: 'tel:+6797630785',
  whatsappHref: 'https://wa.me/6797630785',
  linkedinHref: 'https://www.linkedin.com/company/meridian-solutions-pte-ltd/',
  email: 'bula@meridiansolutionsfiji.com',
  projectsEmail: 'projects@meridiansolutionsfiji.com',
  dispatchEndpoint: 'https://formsubmit.co/ajax/projects@meridiansolutionsfiji.com',
  headquarters:
    'Youth Dream Center, Nabalebale Village, Wailevu East, Cakaudrove, Vanua Levu, Fiji',
  coverage: 'Cakaudrove, Macuata & Bua Provinces (On-Site & Online)',
};
