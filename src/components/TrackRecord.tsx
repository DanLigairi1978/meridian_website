import React, { useMemo, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Compass, Globe, Moon, Sparkles } from 'lucide-react';
import {
  ADVISORY_CASES,
  BILINGUAL_COPY,
  DIGITAL_PLATFORMS,
  Language,
} from '../data/content';
import { calculateVolauTelemetry } from '../utils/volauLunar';

interface TrackRecordProps {
  language: Language;
}

const MoonPhaseGraphic: React.FC<{ phaseIndex: number }> = ({ phaseIndex }) => {
  // Renders a crisp minimal geometric lunar phase disc for octants 0..7
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className="h-10 w-10 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="20" cy="20" r="17" fill="#07273A" stroke="#548673" strokeWidth="1.5" />
      {phaseIndex === 1 && (
        <path d="M20 3 A17 17 0 0 1 20 37 A11 17 0 0 0 20 3 Z" fill="#EDF4F1" />
      )}
      {phaseIndex === 2 && <path d="M20 3 A17 17 0 0 1 20 37 Z" fill="#EDF4F1" />}
      {phaseIndex === 3 && (
        <path d="M20 3 A17 17 0 0 1 20 37 A9 17 0 0 1 20 3 Z" fill="#EDF4F1" />
      )}
      {phaseIndex === 4 && <circle cx="20" cy="20" r="15.5" fill="#EDF4F1" />}
      {phaseIndex === 5 && (
        <path d="M20 3 A17 17 0 0 0 20 37 A9 17 0 0 0 20 3 Z" fill="#EDF4F1" />
      )}
      {phaseIndex === 6 && <path d="M20 3 A17 17 0 0 0 20 37 Z" fill="#EDF4F1" />}
      {phaseIndex === 7 && (
        <path d="M20 3 A17 17 0 0 0 20 37 A11 17 0 0 1 20 3 Z" fill="#EDF4F1" />
      )}
    </svg>
  );
};

export const TrackRecord: React.FC<TrackRecordProps> = ({ language }) => {
  const [dayOffset, setDayOffset] = useState(0);
  const copy = BILINGUAL_COPY[language].sections;

  const telemetry = useMemo(() => {
    const target = new Date();
    target.setUTCDate(target.getUTCDate() + dayOffset);
    return calculateVolauTelemetry(target);
  }, [dayOffset]);

  return (
    <div className="w-full bg-white">
      {/* PART A: ADVISORY & COMPLIANCE WINS */}
      <section id="track-record" className="w-full scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* 50/50 Editorial Lead Row with Eco-Tourism Photo */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.16em] text-meridian-sage">
                {copy.trackEyebrow}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-meridian-navy sm:text-3xl lg:text-4xl">
                {copy.trackHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-meridian-slate">
                Every engagement is measured by signed permits, certified grant applications,
                functioning financial books, and community-owned platforms running without outside
                retainers.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-sm bg-meridian-sage-tint px-3 py-1.5 text-xs font-semibold text-meridian-sage">
                  NaVualiku Certified Plans
                </span>
                <span className="rounded-sm bg-meridian-surface px-3 py-1.5 text-xs font-semibold text-meridian-navy">
                  SVTC 139-Village Rollout
                </span>
                <span className="rounded-sm bg-meridian-surface px-3 py-1.5 text-xs font-semibold text-meridian-ocean">
                  LTA &amp; Statutory Compliance
                </span>
              </div>
            </div>

            <div className="overflow-hidden border border-meridian-navy/10 lg:col-span-6">
              <img
                src="/assets/images/track-ecotourism.jpg"
                alt="Guided eco-tourism trail through lush Cakaudrove rainforest leading to a clear waterfall"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* 4 Clean Case Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ADVISORY_CASES.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between border border-meridian-navy/10 bg-meridian-surface p-7 transition-colors hover:border-meridian-ocean/40 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-meridian-sage">
                      {item.tag}
                    </span>
                    <span className="bg-white px-2.5 py-1 text-xs font-semibold text-meridian-navy ring-1 ring-meridian-navy/10">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-bold text-meridian-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-meridian-slate">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PART B: PROPRIETARY DIGITAL INFRASTRUCTURE + LIVE VOLAU TELEMETRY BAR */}
      <section
        id="platforms"
        className="w-full scroll-mt-20 border-t border-meridian-navy/10 bg-meridian-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* 50/50 Editorial Lead Row with Digital Tablet/Phone Photo */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 overflow-hidden border border-meridian-navy/10 lg:order-1 lg:col-span-6">
              <img
                src="/assets/images/track-digital.jpg"
                alt="Rugged tablet and smartphone resting on a wooden desk displaying the Vanua Levu eco-tourism map and Volau lunar calendar interface"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.16em] text-meridian-sage">
                {copy.platformsEyebrow}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-meridian-navy sm:text-3xl lg:text-4xl">
                {copy.platformsHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-meridian-slate">
                Instead of locking rural operators into expensive offshore SaaS tools, we engineer
                lightweight, offline-resilient platforms rooted in Northern Fiji’s ecology and
                community ownership.
              </p>
            </div>
          </div>

          {/* 3 Proprietary Platform Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {DIGITAL_PLATFORMS.map((platform, idx) => (
              <article
                key={platform.id}
                className="flex flex-col justify-between border border-meridian-navy/10 bg-white p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-sm bg-meridian-sage-tint px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-meridian-sage">
                      {platform.badge}
                    </span>
                    {idx === 0 && <Compass className="h-5 w-5 text-meridian-ocean" />}
                    {idx === 1 && <Moon className="h-5 w-5 text-meridian-sage" />}
                    {idx === 2 && <Globe className="h-5 w-5 text-meridian-navy" />}
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-bold text-meridian-navy">
                    {platform.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-meridian-slate">
                    {platform.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-meridian-navy/10 pt-4 text-xs font-semibold text-meridian-ocean">
                  {platform.highlight}
                </p>
              </article>
            ))}
          </div>

          {/* INNOVATIVE FEATURE: LIVE VOLAU SEASONAL & LUNAR TELEMETRY BAR */}
          <div
            data-testid="volau-telemetry-bar"
            className="mt-10 overflow-hidden border border-meridian-navy bg-meridian-navy text-white"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 bg-meridian-navy-deep px-6 py-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-meridian-sage" />
                <span className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-meridian-sage-tint">
                  Live Volau Seasonal &amp; Lunar Telemetry
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="https://volau-f479d.web.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-sm bg-meridian-sage px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-meridian-ocean"
                >
                  Powered by Volau Data Engine ↗
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12 lg:items-center lg:p-8">
              {/* Real-Time Lunar Phase Readout */}
              <div className="flex items-start gap-4 lg:col-span-4">
                <MoonPhaseGraphic phaseIndex={telemetry.phaseIndex} />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-meridian-sage-tint/80">
                    Lunar Phase ({telemetry.formattedDate})
                  </p>
                  <p className="mt-0.5 font-heading text-lg font-bold text-white">
                    {telemetry.phaseNameEn}{' '}
                    <span className="text-sm font-medium text-meridian-sage-tint">
                      · {telemetry.illuminationPercent}%
                    </span>
                  </p>
                  <p className="text-xs text-white/80">
                    iTaukei: {telemetry.phaseNameFj} (Day {telemetry.lunarAgeDays} of 29.5)
                  </p>
                  <p className="mt-1 text-[11px] text-meridian-sage-tint/85">
                    {telemetry.tidalState}
                  </p>
                </div>
              </div>

              {/* Traditional Fijian Seasonal Indicator */}
              <div className="border-t border-white/10 pt-4 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-meridian-sage-tint/80">
                  <Calendar className="h-3.5 w-3.5 text-meridian-sage" />
                  <span>
                    Traditional Fijian Seasonal Indicator · Vula {telemetry.monthNumber}/12 (
                    {telemetry.fijianCalendarMonth})
                  </span>
                </div>
                <p className="mt-1 font-heading text-base font-bold text-white">
                  {telemetry.fijianMonthName}{' '}
                  <span className="font-normal text-meridian-sage-tint">
                    — {telemetry.fijianSeasonLabel}
                  </span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/80">
                  <strong className="font-semibold text-white">Land:</strong>{' '}
                  {telemetry.cropIndicator}{' '}
                  <strong className="font-semibold text-white">Marine:</strong>{' '}
                  {telemetry.maritimeIndicator}
                </p>
                <p className="mt-1 text-[11px] text-meridian-sage-tint/85">
                  Lunar Cue: {telemetry.lunarPlantingCue}
                </p>
              </div>

              {/* Interactive Date Stepper */}
              <div className="flex flex-wrap items-center justify-start gap-2 border-t border-white/10 pt-4 lg:col-span-3 lg:justify-end lg:border-t-0 lg:pt-0">
                <button
                  type="button"
                  onClick={() => setDayOffset((d) => d - 7)}
                  aria-label="Previous 7 days"
                  className="inline-flex items-center gap-1 border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>-7d</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDayOffset(0)}
                  className={`border px-3 py-2 text-xs font-semibold transition-colors ${
                    dayOffset === 0
                      ? 'border-meridian-sage bg-meridian-sage text-white'
                      : 'border-white/20 bg-white/5 text-white hover:bg-white/15'
                  }`}
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => setDayOffset((d) => d + 7)}
                  aria-label="Next 7 days"
                  className="inline-flex items-center gap-1 border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <span>+7d</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
