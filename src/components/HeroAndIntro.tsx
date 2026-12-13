import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BILINGUAL_COPY, InquiryTab, Language, TELEMETRY_METRICS } from '../data/content';
import { MasiPatternMotif, NetworkNodesMotif } from './BrandMotifs';

interface HeroAndIntroProps {
  language: Language;
  onSelectInquiry: (tab: InquiryTab) => void;
}

export const HeroAndIntro: React.FC<HeroAndIntroProps> = ({ language, onSelectInquiry }) => {
  const navigate = useNavigate();
  const heroCopy = BILINGUAL_COPY[language].hero;
  const introCopy = BILINGUAL_COPY[language].intro;
  const metrics = TELEMETRY_METRICS[language];

  const goToContact = (tab: InquiryTab) => {
    onSelectInquiry(tab);
    navigate(`/contact?tab=${tab}#contact`);
  };

  return (
    <div id="top">
      {/* HERO COMMAND CENTER */}
      <section className="relative overflow-hidden bg-white pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        {/* Subtle brand motifs in hero corners */}
        <NetworkNodesMotif className="absolute -left-8 top-4 h-56 w-72 sm:h-64 sm:w-80" />
        <MasiPatternMotif className="absolute -right-8 bottom-0 h-56 w-72 sm:h-64 sm:w-80" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-4 inline-flex items-center gap-2 rounded-sm bg-meridian-sage-tint px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-meridian-sage sm:text-xs">
            {heroCopy.eyebrow}
          </p>

          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-meridian-navy sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
            {heroCopy.headline}
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-meridian-slate sm:text-lg">
            {heroCopy.subhead}
          </p>

          {/* Dual Side-by-Side CTAs matching reference layout */}
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={() => goToContact('msme')}
              className="inline-flex items-center justify-center gap-2 border-2 border-meridian-navy bg-white px-7 py-3.5 text-sm font-semibold text-meridian-navy transition-colors hover:bg-meridian-navy hover:text-white"
            >
              <span>{heroCopy.ctaMsme}</span>
            </button>

            <button
              type="button"
              onClick={() => goToContact('donor')}
              className="inline-flex items-center justify-center gap-2 border-2 border-meridian-ocean bg-meridian-ocean px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-meridian-ocean-hover hover:bg-meridian-ocean-hover"
            >
              <span>{heroCopy.ctaDonor}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH EDGE-TO-EDGE HERO PHOTOGRAPH */}
      <div className="w-full overflow-hidden bg-meridian-navy">
        <img
          src="/assets/images/hero-vanua-levu.jpg"
          alt="Panoramic view of lush Vanua Levu emerald-sage coastal hills and rainforest meeting a deep ocean-blue bay at sunrise"
          className="h-[260px] w-full object-cover object-center sm:h-[380px] md:h-[460px] lg:h-[540px]"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* 50/50 INTRO SPLIT (Matching Reference "Trusted Business Consultants" Block) */}
      <section className="w-full bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
          {/* Left Structured Text Block */}
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20 xl:px-24">
            <span className="mb-3 inline-block text-xs font-bold tracking-[0.16em] text-meridian-sage">
              {introCopy.eyebrow}
            </span>
            <h2 className="font-heading text-2xl font-bold leading-snug text-meridian-navy sm:text-3xl lg:text-4xl">
              {introCopy.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-meridian-slate">
              {introCopy.body}
            </p>
            <div className="mt-8">
              <Link
                to="/track-record"
                className="inline-flex items-center gap-2 bg-meridian-ocean px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-meridian-ocean-hover"
              >
                <span>{introCopy.cta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Edge-to-Edge Photograph */}
          <div className="min-h-[300px] w-full bg-meridian-surface lg:min-h-[440px]">
            <img
              src="/assets/images/about-workshop.jpg"
              alt="Fijian business advisors and rural women cooperative leaders reviewing financial workbooks and a laptop in an open-air Cakaudrove community hall"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* FULL-WIDTH DEEP NAVY TELEMETRY STRIP */}
      <section
        aria-label="Key Impact Metrics"
        className="w-full border-y border-meridian-navy-deep bg-meridian-navy py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col items-start border-l-2 border-meridian-sage pl-4 sm:pl-5"
              >
                <span className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  {metric.value}
                </span>
                <span className="mt-2 text-xs font-semibold uppercase tracking-wider text-meridian-sage-tint/90 sm:text-sm">
                  <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-meridian-sage align-middle" />
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
