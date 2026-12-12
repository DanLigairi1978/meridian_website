export interface VolauTelemetry {
  dateIso: string;
  formattedDate: string;
  lunarAgeDays: number;
  illuminationPercent: number;
  phaseNameEn: string;
  phaseNameFj: string;
  phaseIndex: number; // 0..7
  fijianMonthName: string;
  fijianSeasonLabel: string;
  ecologicalIndicator: string;
}

// Known astronomical New Moon reference epoch: Jan 6, 2000 18:14 UTC
const KNOWN_NEW_MOON_UTC_MS = Date.UTC(2000, 0, 6, 18, 14, 0);
const SYNODIC_MONTH_DAYS = 29.53058867;
const MS_PER_DAY = 86_400_000;

interface FijianMonthEntry {
  name: string;
  seasonLabel: string;
  indicator: string;
}

// Traditional iTaukei Fijian seasonal calendar (aligned with SVTC / Marika Radua's Vanua Levu seasonal indicators)
const FIJIAN_SEASONAL_CALENDAR: FijianMonthEntry[] = [
  {
    name: 'Vula i Nuqa Levu',
    seasonLabel: 'Peak Reef & Coastal Harvest',
    indicator: 'Rabbitfish (nuqa) spawning runs along reef passages; humid warm trade winds.',
  },
  {
    name: 'Vula i Sevu',
    seasonLabel: 'First-Fruits Yam Harvest',
    indicator: 'Early uvi (yam) maturity; inland river pools full for highland eco-trails.',
  },
  {
    name: 'Vula i Kelikeli',
    seasonLabel: 'Main Yam Digging Season',
    indicator: 'Harvesting mature root crops; transitional calm periods between cyclone troughs.',
  },
  {
    name: 'Vula i Gasau',
    seasonLabel: 'Flowering of the Wild Reed',
    indicator: 'Gasau reeds plume along Cakaudrove valleys; cooler southeast trade winds begin.',
  },
  {
    name: 'Vula i Doi',
    seasonLabel: 'Doi Tree Blossoming',
    indicator: 'Doi trees flower across coastal ridges; prime dry-season clarity for marine & forest tours.',
  },
  {
    name: 'Vula i Werewere',
    seasonLabel: 'Land Clearing & Preparation',
    indicator: 'Cooler dry evenings; traditional garden clearing and reef low-tide gleaning.',
  },
  {
    name: 'Vula i Cukicuki',
    seasonLabel: 'Tilling & Mound Planting',
    indicator: 'Preparing yam mounds across Wailevu & Savusavu; crisp visibility across Natewa Bay.',
  },
  {
    name: 'Vula i Vavakada',
    seasonLabel: 'Staking the New Vines',
    indicator: 'Staking young yam vines; steady southeast trades ideal for coastal heritage voyages.',
  },
  {
    name: 'Vula i Balolo Lailai',
    seasonLabel: 'Lesser Balolo Reef Rising',
    indicator: 'First coral worm spawning indicator on last-quarter tides; warming coastal waters.',
  },
  {
    name: 'Vula i Balolo Levu',
    seasonLabel: 'Major Balolo Reef Rising',
    indicator: 'Peak balolo rising window aligned to lunar quarter; abundant coastal reef activity.',
  },
  {
    name: 'Vula i Nuqa Lailai',
    seasonLabel: 'Early Nuqa Reef Run',
    indicator: 'Early rabbitfish arrival in shallow lagoons; lush rainforest canopy growth.',
  },
  {
    name: 'Vula i Tuki',
    seasonLabel: 'Breadfruit & Summer Bounty',
    indicator: 'Mature uto (breadfruit) & seasonal tropical fruits; warm equatorial rains.',
  },
];

const LUNAR_PHASES: Array<{ en: string; fj: string }> = [
  { en: 'New Moon', fj: 'Vula Vou' },
  { en: 'Waxing Crescent', fj: 'Vula Tubu Lailai' },
  { en: 'First Quarter', fj: 'Vula Veimama (Tubu)' },
  { en: 'Waxing Gibbous', fj: 'Vula Voleka ni Taucoko' },
  { en: 'Full Moon', fj: 'Vula Taucoko' },
  { en: 'Waning Gibbous', fj: 'Vula Lutu Lailai' },
  { en: 'Last Quarter', fj: 'Vula Veimama (Lutu)' },
  { en: 'Waning Crescent', fj: 'Vula Mate Voleka' },
];

/**
 * Pure client-side Volau Lunar & Traditional Fijian Seasonal calculator.
 * Uses UTC day delta from the J2000 New Moon epoch for deterministic results across browsers.
 */
export function calculateVolauTelemetry(inputDate: Date = new Date()): VolauTelemetry {
  const safeDate = Number.isNaN(inputDate.getTime()) ? new Date() : inputDate;
  const elapsedDays = (safeDate.getTime() - KNOWN_NEW_MOON_UTC_MS) / MS_PER_DAY;
  const normalizedAge =
    ((elapsedDays % SYNODIC_MONTH_DAYS) + SYNODIC_MONTH_DAYS) % SYNODIC_MONTH_DAYS;

  const phaseFraction = normalizedAge / SYNODIC_MONTH_DAYS;
  const illuminationPercent = Math.round(
    ((1 - Math.cos(phaseFraction * 2 * Math.PI)) / 2) * 100
  );

  // Map normalized phase fraction [0, 1) to 8 standard octants
  const phaseIndex = Math.floor(((phaseFraction * 8) + 0.5) % 8);
  const phase = LUNAR_PHASES[phaseIndex];

  // Extract Fiji local calendar parts (UTC+12) so dateIso, formattedDate, and Fijian month stay consistent
  const fijiParts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Pacific/Fiji',
  }).formatToParts(safeDate);
  const fijiYear = fijiParts.find((p) => p.type === 'year')?.value ?? '2000';
  const fijiMonth = fijiParts.find((p) => p.type === 'month')?.value ?? '01';
  const fijiDay = fijiParts.find((p) => p.type === 'day')?.value ?? '01';

  const monthIndex = Math.max(0, Math.min(11, Number(fijiMonth) - 1)); // 0..11 in Pacific/Fiji
  const season = FIJIAN_SEASONAL_CALENDAR[monthIndex];

  const formattedDate = new Intl.DateTimeFormat('en-FJ', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Pacific/Fiji',
  }).format(safeDate);

  return {
    dateIso: `${fijiYear}-${fijiMonth}-${fijiDay}`,
    formattedDate,
    lunarAgeDays: Number(normalizedAge.toFixed(1)),
    illuminationPercent,
    phaseNameEn: phase.en,
    phaseNameFj: phase.fj,
    phaseIndex,
    fijianMonthName: season.name,
    fijianSeasonLabel: season.seasonLabel,
    ecologicalIndicator: season.indicator,
  };
}
