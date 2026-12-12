export interface VolauTelemetry {
  dateIso: string;
  formattedDate: string;
  monthNumber: number; // 1..12
  fijianCalendarMonth: string; // e.g. Tiseba
  lunarAgeDays: number;
  illuminationPercent: number;
  phaseNameEn: string;
  phaseNameFj: string;
  phaseIndex: number; // 0..7
  tidalState: string;
  lunarPlantingCue: string;
  fijianMonthName: string; // e.g. Vula I Nuqa Lailai
  fijianSeasonLabel: string; // e.g. Month of Low Availability of Rabbitfish
  ecologicalIndicator: string; // Combined concise summary
  cropIndicator: string;
  maritimeIndicator: string;
  floraIndicator: string;
  marineHighlight: string;
}

interface VolauMonthEntry {
  number: number;
  monthEn: string;
  monthFj: string;
  titleFj: string;
  titleEn: string;
  cropEn: string;
  maritimeEn: string;
  floraEn: string;
  marineHighlight: string;
}

/**
 * Authoritative 12-month Fijian traditional calendar sourced directly from
 * Volau Project (constants.ts & https://volau-f479d.web.app/).
 */
const VOLAU_SEASONAL_CALENDAR: VolauMonthEntry[] = [
  {
    number: 1,
    monthEn: 'January',
    monthFj: 'Janueri',
    titleFj: 'Vula I Nuqa Levu',
    titleEn: 'Month of Abundance of Rabbitfish',
    cropEn: 'Ideal time to plant Dalo ni Tana, Dalo ni Vuci, Vudi, Jaina, Tivoli.',
    maritimeEn:
      'Great abundance of Rabbitfish, Parrotfish; crabs, Giant Trevally and Spanish Mackerel spawning.',
    floraEn: 'Damanu, Lagakali and Buaniviti flowering (used for perfumed oil and garlands).',
    marineHighlight: 'Rabbitfish (abundance)',
  },
  {
    number: 2,
    monthEn: 'February',
    monthFj: 'Feperueri',
    titleFj: 'Vula I Sevu',
    titleEn: 'Month of Presentation of First Fruits',
    cropEn: 'Breadfruit, taro, cassava harvest.',
    maritimeEn: 'Sea slugs and univalves abundant.',
    floraEn: 'Dakua Salusalu flowering.',
    marineHighlight: 'Spangled emperor (abundance)',
  },
  {
    number: 3,
    monthEn: 'March',
    monthFj: 'Maji',
    titleFj: 'Vula I Kelikeli',
    titleEn: 'Month of Harvesting Yams',
    cropEn: 'Yam harvest and planting begins.',
    maritimeEn: 'Crabs, mana, kuka are fat. Small fish abundant. Tugadra appears.',
    floraEn: 'Yaka tree flowering. Vutu and Ivi are maturing.',
    marineHighlight: 'Spangled emperor (abundance)',
  },
  {
    number: 4,
    monthEn: 'April',
    monthFj: 'Epereli',
    titleFj: 'Vula I Gasau',
    titleEn: 'Month of Flowering of Reeds',
    cropEn: 'Start planting leafy vegetables.',
    maritimeEn: 'Goldspot Herring, Sardinella, Barracuda, Trevally netted.',
    floraEn: 'Duruka and Vico flowering. Reeds are plentiful.',
    marineHighlight: 'Spanish mackerel (abundance)',
  },
  {
    number: 5,
    monthEn: 'May',
    monthFj: 'Me',
    titleFj: 'Vula I Doi',
    titleEn: 'Month of Flowering of the Doi',
    cropEn: 'Direct planting (cucumber, watermelon, beans, okra, corn, garlic).',
    maritimeEn: 'Goldspot Herring, Sardinella, Bigeyed scad netted.',
    floraEn: 'Doi tree flowering.',
    marineHighlight: 'Yellowfin tuna (peak season)',
  },
  {
    number: 6,
    monthEn: 'June',
    monthFj: 'Jiune',
    titleFj: 'Vula I Werewere',
    titleEn: 'Month of Weeding and Clearing',
    cropEn: 'Begin weeding and planting first yams.',
    maritimeEn: 'Spanish Mackerel, Barracuda, Trevally abundant.',
    floraEn: 'Dilo and Dakua Salusalu fruiting. Kawai is planted.',
    marineHighlight: 'Octopus (season begins)',
  },
  {
    number: 7,
    monthEn: 'July',
    monthFj: 'Julai',
    titleFj: 'Vula I Cukicuki',
    titleEn: 'Month of Soil Preparation',
    cropEn: 'Soil preparation and taro planting.',
    maritimeEn: 'Octopus abundant. Matu, Salala, Tugadra, Kanace also abundant.',
    floraEn: 'Moivi, Leilei, Tavola, Sinu, Wi, Mango, Kavika, Moli flowering.',
    marineHighlight: 'Octopus (abundant)',
  },
  {
    number: 8,
    monthEn: 'August',
    monthFj: 'Okosita',
    titleFj: 'Vula I Senidrala',
    titleEn: 'Month of Flowering of Drala',
    cropEn: 'Cassava, taro, ginger, yams, plantain, bananas ideal.',
    maritimeEn: 'Octopus high season. Vaya abundant.',
    floraEn: 'Drala, Damanu, Kauceuti flowering. Tiri and Vaivai fruiting.',
    marineHighlight: 'Kawakawa / Grouper (spawning)',
  },
  {
    number: 9,
    monthEn: 'September',
    monthFj: 'Seviteba',
    titleFj: 'Vula I Vavakada',
    titleEn: 'Month of Sprouting Yams',
    cropEn: 'Taro and Kawai yam planting. Competitions held for yam planting.',
    maritimeEn: 'Kawakawa and Donu still breeding.',
    floraEn: 'Mango, Drala, Wadamu flowering.',
    marineHighlight: 'Brown-marbled grouper (spawning)',
  },
  {
    number: 10,
    monthEn: 'October',
    monthFj: 'Okotova',
    titleFj: 'Vula I Balolo Lailai',
    titleEn: 'Month of Small Supply of Balolo',
    cropEn: 'Kawai yam cultivation.',
    maritimeEn: 'First appearance of Balolo.',
    floraEn: 'Mokosoi and Misimisi flowering.',
    marineHighlight: 'Balolo (first appearance)',
  },
  {
    number: 11,
    monthEn: 'November',
    monthFj: 'Noveba',
    titleFj: 'Vula I Balolo Levu',
    titleEn: 'Month of Abundant Supply of Balolo',
    cropEn: 'Leafy vegetables planting (rourou, bele, watercress).',
    maritimeEn: 'Second larger appearance of Balolo.',
    floraEn: 'Mango, Pineapple, Kavika, Dawa fruiting. Moivi, Tomanu also fruiting.',
    marineHighlight: 'Balolo (abundance)',
  },
  {
    number: 12,
    monthEn: 'December',
    monthFj: 'Tiseba',
    titleFj: 'Vula I Nuqa Lailai',
    titleEn: 'Month of Low Availability of Rabbitfish',
    cropEn: 'Breadfruit maturity. Planting various crops.',
    maritimeEn: 'Rabbitfish low supply. Sharks breeding.',
    floraEn: 'Flamboyant, Nuqanuqa, Buabua, Sekoula, Kuasi, Sinu trees flowering.',
    marineHighlight: 'Rabbitfish (low supply)',
  },
];

// Authoritative iTaukei lunar phase labels from Volau (VolauLandingNew.tsx)
const VOLAU_LUNAR_PHASES: Array<{ en: string; fj: string }> = [
  { en: 'New Moon', fj: 'Vula Vou' },
  { en: 'Waxing Crescent', fj: 'Toka ni Vula Vou' },
  { en: 'First Quarter', fj: 'Vula Veimama' },
  { en: 'Waxing Gibbous', fj: 'Vula Tolu' },
  { en: 'Full Moon', fj: 'Vula Levu' },
  { en: 'Waning Gibbous', fj: 'Dabe na Vula Levu' },
  { en: 'Last Quarter', fj: 'Veimama ni Vula Buto' },
  { en: 'Waning Crescent', fj: 'Vula Buto' },
];

// Authoritative iTaukei lunar planting cues from Volau (constants.ts -> MOON_PHASES_PLANTING_FJ)
const VOLAU_LUNAR_PLANTING_CUES: string[] = [
  'Toka ni Vula Vou ki na Veimama Nivula (7 na siga)',
  'Vula Veimama ki na Vulalevu (7-9 na siga)',
  'Vula Levu - ki na Vula Buto (14-16 na siga)',
  'Vula Buto ki na Toka ni Vula Vou (7 na siga)',
];

const SYNODIC_CYCLE_DAYS = 29.5305882;

/**
 * Volau Lunar & Traditional Fijian Seasonal calculator.
 * Matches the live Volau engine (https://volau-f479d.web.app/) using Pacific/Fiji
 * calendar dates so telemetry stays deterministic across browsers and timezones.
 */
export function calculateVolauTelemetry(inputDate: Date = new Date()): VolauTelemetry {
  const safeDate = Number.isNaN(inputDate.getTime()) ? new Date() : inputDate;

  // Extract Fiji local calendar parts (Pacific/Fiji, UTC+12)
  const fijiParts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Pacific/Fiji',
  }).formatToParts(safeDate);
  const fijiYearStr = fijiParts.find((p) => p.type === 'year')?.value ?? '2000';
  const fijiMonthStr = fijiParts.find((p) => p.type === 'month')?.value ?? '01';
  const fijiDayStr = fijiParts.find((p) => p.type === 'day')?.value ?? '01';

  let year = Number(fijiYearStr);
  let month = Number(fijiMonthStr);
  const day = Number(fijiDayStr);

  // Volau's exact lunar cycle calculation (from VolauLandingNew.tsx)
  if (month < 3) {
    year -= 1;
    month += 12;
  }
  month += 1;

  const c = 365.25 * year;
  const e = 30.6 * month;
  const totalDays = c + e + day - 694039.09;
  const cycles = totalDays / SYNODIC_CYCLE_DAYS;
  const fraction = cycles - Math.floor(cycles);
  const lunarAgeDays = Math.round(fraction * SYNODIC_CYCLE_DAYS);
  const illuminationPercent = Math.round(((1 - Math.cos(2 * Math.PI * fraction)) / 2) * 100);

  let phaseIndex = Math.round(fraction * 8);
  if (phaseIndex >= 8) phaseIndex = 0;

  const phase = VOLAU_LUNAR_PHASES[phaseIndex];
  const isSpringTide =
    phaseIndex === 0 || phaseIndex === 4 || illuminationPercent >= 85 || illuminationPercent <= 15;
  const tidalState = isSpringTide
    ? 'Spring Tide Regime (Ua Levu)'
    : 'Neap / Moderate Tide (Ua Lailai)';

  const cueIndex = Math.min(3, Math.floor((lunarAgeDays / 29.53) * 4));
  const lunarPlantingCue = VOLAU_LUNAR_PLANTING_CUES[cueIndex] ?? phase.fj;

  const monthIndex = Math.max(0, Math.min(11, Number(fijiMonthStr) - 1));
  const season = VOLAU_SEASONAL_CALENDAR[monthIndex];

  const formattedDate = new Intl.DateTimeFormat('en-FJ', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Pacific/Fiji',
  }).format(safeDate);

  return {
    dateIso: `${fijiYearStr}-${fijiMonthStr}-${fijiDayStr}`,
    formattedDate,
    monthNumber: season.number,
    fijianCalendarMonth: season.monthFj,
    lunarAgeDays,
    illuminationPercent,
    phaseNameEn: phase.en,
    phaseNameFj: phase.fj,
    phaseIndex,
    tidalState,
    lunarPlantingCue,
    fijianMonthName: season.titleFj,
    fijianSeasonLabel: season.titleEn,
    ecologicalIndicator: `${season.cropEn} ${season.maritimeEn}`,
    cropIndicator: season.cropEn,
    maritimeIndicator: season.maritimeEn,
    floraIndicator: season.floraEn,
    marineHighlight: season.marineHighlight,
  };
}
