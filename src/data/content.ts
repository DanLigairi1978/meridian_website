export type Language = 'en' | 'fj';
export type InquiryTab = 'donor' | 'msme' | 'digital';

export interface BilingualStrings {
  nav: {
    home: string;
    capabilities: string;
    trackRecord: string;
    platforms: string;
    team: string;
    contact: string;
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
  sections: {
    capabilitiesEyebrow: string;
    capabilitiesHeading: string;
    trackEyebrow: string;
    trackHeading: string;
    platformsEyebrow: string;
    platformsHeading: string;
    teamEyebrow: string;
    teamHeading: string;
    contactEyebrow: string;
    contactHeading: string;
    contactSubhead: string;
    dispatchCta: string;
  };
}

export const BILINGUAL_COPY: Record<Language, BilingualStrings> = {
  en: {
    nav: {
      home: 'Home',
      capabilities: 'Capabilities',
      trackRecord: 'Track Record',
      platforms: 'Platforms',
      team: 'Team',
      contact: 'Contact',
      teamContact: 'Team & Contact',
      profileCta: 'Capability Profile (PDF)',
    },
    hero: {
      eyebrow: 'CONNECTING TECHNOLOGY TO TRADITION & RURAL COMMUNITIES',
      headline: 'Grassroots to Commercial Readiness. Built in Vanua Levu.',
      subhead:
        'We equip rural MSMEs, women-led cooperatives, transport operators, and community-based tourism ventures across Northern Fiji with financial compliance, governance, hospitality standards, and self-managed digital infrastructure.',
      ctaMsme: 'Get Grant & Business Ready',
      ctaDonor: 'Commission a Program',
    },
    intro: {
      eyebrow: 'BASED IN CAKAUDROVE',
      heading: 'Builders on the Ground. Not Policy Papers from Suva.',
      body: 'Headquartered at the Youth Dream Center in Nabalebale Village, Wailevu East, Meridian Solutions bridges the gap between rural community enterprises and formal institutional funding. We deliver bilingual (English & iTaukei) training, statutory compliance, and proprietary software built for Northern Fiji.',
      cta: 'View Our Track Record',
    },
    sections: {
      capabilitiesEyebrow: '6-PILLAR CAPABILITY MATRIX',
      capabilitiesHeading: 'Practical Commercial Standards for Rural Enterprises',
      trackEyebrow: 'THE RECEIPTS — ADVISORY & COMPLIANCE WINS',
      trackHeading: 'Proven Delivery Across Northern Fiji',
      platformsEyebrow: 'PROPRIETARY DIGITAL INFRASTRUCTURE',
      platformsHeading: 'Self-Managed Platforms Built for Rural Bandwidth',
      teamEyebrow: 'THE GROUND TEAM & SENIOR CONSULTANTS',
      teamHeading: 'Operators, Specialists & Community Builders',
      contactEyebrow: 'DIRECT DISPATCH',
      contactHeading: 'Start a Program or Enterprise Readiness Dispatch',
      contactSubhead:
        'Select your pathway below so our Cakaudrove advisory team routes your request with the right lead specialist.',
      dispatchCta: 'Send Dispatch',
    },
  },
  fj: {
    nav: {
      home: 'Vale',
      capabilities: 'Noda Vuku',
      trackRecord: 'Cakacaka sa Rawati',
      platforms: 'Parokaramu',
      team: 'Timi ni Cakacaka',
      contact: 'Veitaratara',
      teamContact: 'Timi & Veitaratara',
      profileCta: 'iTukutuku ni Kabani (PDF)',
    },
    hero: {
      eyebrow: 'SEMA NA TEKINOLAJI KI NA iTOVO VAKAVANUA KEI NA VEIKORO',
      headline: 'Mai na Koro ki na Bisinisi Vakadonui. Tara e Vanua Levu.',
      subhead:
        'Keitou vakarautaka na bisinisi lalai (MSMEs), soqosoqo ni marama, dauveivakalele, kei na saravanua vakoro e Vanua Levu ena veiqaravi vakailavo, veiliutaki vinaka, veiqaravi ni vulagi, kei na mona livaliva era lewa ga vakataki ira.',
      ctaMsme: 'Vakarautaki ki na iLavo ni Veivuke',
      ctaDonor: 'Tuvana e Dua na Porokaramu',
    },
    intro: {
      eyebrow: 'E CAKAUDROVE NA NODA VALENIVOLAVOLA',
      heading: 'Dauveivakatorocaketaki ena Vanua. Sega ni Vola wale ga mai Suva.',
      body: 'E tiko na neitou valenivolavola liu ena Youth Dream Center e Nabalebale, Wailevu East. Keitou vukei ira na bisinisi vakoro mera rawata na veivuke vakailavo vakamatanitu ena vuli vaka-Viti kei na vaka-Valagi, rejisita vakalawa, kei na parokaramu ni mona livaliva.',
      cta: 'Raica na Cakacaka sa Rawati',
    },
    sections: {
      capabilitiesEyebrow: '6 NA DURU NI VEIQARAVI',
      capabilitiesHeading: 'iVakatagedegede ni Bisinisi me baleta na Veikoro',
      trackEyebrow: 'CAKACAKA SA RAWATI — VEIVAKASALA KEI NA REJISITA',
      trackHeading: 'iVakadinadina ni Veiqaravi e Vanua Levu',
      platformsEyebrow: 'MONA LIVALIVA KEI NA PAROKARAMU',
      platformsHeading: 'iYaya Vakatekinolaji me baleta na Veivanua e Taoni kei na Koro',
      teamEyebrow: 'TIMI NI CAKACAKA KEI NA DAUVEIVAKASALA',
      teamHeading: 'O Ira na Dauveiqaravi e Vanua Levu',
      contactEyebrow: 'VEITARATARA VAKADODONU',
      contactHeading: 'Vakauta Mai na Nomuni Kerekere ni Veiqaravi',
      contactSubhead:
        'Digia na nomuni tabana e ra me rawa ni vosa vakadodonu yani na neitou timi e Cakaudrove.',
      dispatchCta: 'Vakauta na iTukutuku',
    },
  },
};

export interface TelemetryMetric {
  value: string;
  label: string;
}

export const TELEMETRY_METRICS: TelemetryMetric[] = [
  { value: '50+', label: 'MSMEs Prepped for MTCA Grants' },
  { value: '139', label: 'Villages Reached via SVTC' },
  { value: '3', label: 'Vanua Levu Provinces Covered' },
  { value: '2', label: 'Proprietary Digital Platforms Live' },
];

export interface CapabilityPillar {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverable: string;
  theme: 'sage' | 'white' | 'navy';
}

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'finance',
    number: '01',
    title: 'Financial Management & Access to Finance',
    description:
      'Practical bookkeeping, cash-flow tracking, pricing strategy, statutory compliance (ROC/FRCS/LTA registration), bankable business plans, and grant/loan readiness.',
    deliverable:
      'Tangible Deliverable: Bankable business plan, 12-month cash-flow ledger, and complete ROC / FRCS / LTA compliance dossier.',
    theme: 'sage',
  },
  {
    id: 'marketing',
    number: '02',
    title: 'Tourism Marketing & Branding',
    description:
      'Brand identity, graphic arts, digital storytelling, self-managed CMS websites (zero ongoing developer fees), and onboarding onto Vualiku XP and Volau.',
    deliverable:
      'Tangible Deliverable: Brand kit, self-managed CMS website with operator handover training, and live Vualiku XP & Volau listings.',
    theme: 'white',
  },
  {
    id: 'guiding',
    number: '03',
    title: 'Tour Guiding & Storytelling',
    description:
      'Interpretive nature and cultural guiding, traditional seasonal and lunar heritage storytelling, visitor safety, trail standards, and environmental stewardship.',
    deliverable:
      'Tangible Deliverable: Site-specific interpretive trail script, visitor safety SOP, and certified heritage guiding workbook.',
    theme: 'navy',
  },
  {
    id: 'food',
    number: '04',
    title: 'Food Handling, Hygiene & Menu Development',
    description:
      'Commercial kitchen hygiene, safe food handling protocols, local farm-to-table menu engineering, and catering standards backed by 20 years of hospitality operations.',
    deliverable:
      'Tangible Deliverable: Kitchen hygiene checklist, costed farm-to-table menu matrix, and commercial catering prep standards.',
    theme: 'white',
  },
  {
    id: 'hospitality',
    number: '05',
    title: 'Hospitality & Customer Service',
    description:
      'Guest experience mapping, front-of-house communication, cultural hosting standards, accommodation housekeeping, and service recovery for boutique and village stays.',
    deliverable:
      'Tangible Deliverable: End-to-end guest journey playbook, housekeeping audit sheet, and bilingual front-of-house protocol.',
    theme: 'sage',
  },
  {
    id: 'bcp',
    number: '06',
    title: 'Business Resilience & Continuity (BCP)',
    description:
      'Climate and cyclone preparedness, cooperative governance structures, rural transport logistics, and financial buffering for long-term enterprise survival.',
    deliverable:
      'Tangible Deliverable: Cyclone & climate BCP action plan, cooperative governance charter, and emergency reserve framework.',
    theme: 'white',
  },
];

export const DELIVERY_PIPELINE: Array<{ step: string; label: string }> = [
  { step: '01', label: 'On-Site Vanua Levu Audit' },
  { step: '02', label: 'Bilingual Workshop & Custom Workbooks' },
  { step: '03', label: 'Live Compliance & Digital Build' },
  { step: '04', label: 'Face-to-Face & Online Mentoring' },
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
    tag: 'Grant & Finance Readiness',
    title: 'NaVualiku & MTCA MSME Grants',
    summary:
      'Prepared bankable business plans and financial books for Maroroya Falls and Lavena Coastal Walks Cooperative (achieving NaVualiku funding certification), plus assisted 50+ MSMEs with MTCA Pilot MSME Grant applications.',
    metric: '50+ MSMEs Prepared',
  },
  {
    id: 'svtc',
    tag: 'Women’s Enterprise & CMS',
    title: 'SVTC Women’s Enterprise & Custom CMS',
    summary:
      'Partnered with Na I Soqosoqo Vakamarama iTaukei Cakaudrove (15 districts, 139 villages) for business registration and grant training; built the region’s first women’s NGO website with a self-managed CMS.',
    metric: '15 Districts · 139 Villages',
  },
  {
    id: 'transport',
    tag: 'Statutory & LTA Licensing',
    title: 'Rural Transport & Licensing Compliance',
    summary:
      'Compiled technical and regulatory documentation securing 4 Licensed Hire (LH) permits at the Youth Dream Center for Baleyaganikula Taxis & Transportation, plus registration and digital marketing for Urabuta Taxis & Tours.',
    metric: '4 LH Permits Secured',
  },
  {
    id: 'advisory',
    tag: 'Multi-Province Advisory',
    title: '5-Year Vanua Levu Community Advisory',
    summary:
      'Ongoing governance, financial literacy, and product development for Waisali Nature Experience, Bavana Eco Tours, LOU Trusts, food vendors, and cooperatives across all 3 Vanua Levu provinces.',
    metric: '3 Provinces Covered',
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
    badge: 'Offline-Capable Eco-Tourism',
    name: 'Vualiku XP',
    description:
      'Offline-capable eco-tourism directory, itinerary builder, and booking engine connecting Northern Fiji community operators to travelers.',
    highlight: 'Built for low-bandwidth rural Vanua Levu mobile networks',
  },
  {
    id: 'volau',
    badge: 'Cultural & Ecological Intelligence',
    name: 'Volau Platform & App',
    description:
      'Digitized Traditional Seasonal & Lunar Calendar (based on SVTC / Marika Radua’s cultural research) for agricultural, maritime, and experiential travel planning.',
    highlight: 'Real-time lunar & traditional Fijian seasonal telemetry',
  },
  {
    id: 'community-roots',
    badge: 'Community Infrastructure',
    name: 'Community Roots (nabalebalemc.org)',
    description:
      'Pro-bono official website for Nabalebale Methodist Church alongside village trust incorporations and digital democracy workshops.',
    highlight: 'Zero-fee self-managed community digital stewardship',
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
    specialty: 'Finance, Access to Finance & BCP',
    bio: 'Former Ministry of Finance & national finance sector specialist. Leads MSME financial literacy, bookkeeping, and bankable grant readiness (SVTC, Maroroya Falls, Lavena).',
    accent: 'sage',
  },
  {
    id: 'miliseini',
    name: 'Miliseini Matai',
    roleTitle: 'Co-Founder & Director',
    specialty: 'Governance & Organizational Resilience',
    bio: 'Community enterprise and cooperative governance facilitator specializing in transparent decision-making, benefit-sharing structures, and leadership accountability.',
    accent: 'ocean',
  },
  {
    id: 'daniel',
    name: 'Daniel Ganilau Ligairi',
    roleTitle: 'Co-Founder & Director',
    specialty: 'Tourism Marketing, Branding & ICT',
    bio: '25+ years in hardware, networking, and full-stack software development; 20 years in filmmaking and graphic arts. Architects self-managed web platforms, regulatory documentation, and blended digital mentoring.',
    accent: 'sage',
  },
  {
    id: 'jonetani',
    name: 'Jonetani Jioji',
    roleTitle: 'Lead ICT & AI Consultant',
    specialty: 'Cloud, Systems Architecture & AI Solutions',
    bio: 'California-based veteran with 30+ years of advanced ICT experience. Former AWS Database Engineer and current Lead ICT Manager in Campbell Soup Company’s IT & Network Department; serves as lead technical consultant across Meridian Solutions’ AI products and web platforms.',
    accent: 'ocean',
  },
  {
    id: 'meli',
    name: 'Ratu Meli Rokotakala',
    roleTitle: 'Associate Lead Trainer',
    specialty: 'Hospitality & Culinary Operations',
    bio: 'Owner/operator of Melis Artfeast Investment & Planters Accommodation with 20 years of commercial hospitality experience in food hygiene, menu engineering, and guest service.',
    accent: 'sage',
  },
  {
    id: 'lekima',
    name: 'Lekima Bureilobau',
    roleTitle: 'Associate Lead Trainer',
    specialty: 'Tour Guiding & Environmental Resilience',
    bio: 'National Trust of Fiji Park Ranger (Waisali Rainforest Reserve & Sigatoka Sand Dunes). Endemic flora/fauna guide, youth educator, and local TC Yasa disaster relief coordinator.',
    accent: 'ocean',
  },
];

export const MSME_CHECKLIST_OPTIONS = [
  'ROC/FRCS Registration',
  'Business Plan/Grant',
  'Website/Booking',
  'Hospitality Training',
] as const;

export const CONTACT_DETAILS = {
  phoneDisplay: '+679 7630785',
  phoneHref: 'tel:+6797630785',
  whatsappHref: 'https://wa.me/6797630785',
  email: 'bula@meridiansolutionsfiji.com',
  projectsEmail: 'projects@meridiansolutionsfiji.com',
  dispatchEndpoint: 'https://formsubmit.co/ajax/projects@meridiansolutionsfiji.com',
  headquarters:
    'Youth Dream Center, Nabalebale Village, Wailevu East, Cakaudrove, Vanua Levu, Fiji',
  coverage: 'Cakaudrove, Macuata & Bua Provinces (On-Site & Blended Online)',
};
