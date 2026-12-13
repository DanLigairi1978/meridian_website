import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  BILINGUAL_COPY,
  CAPABILITY_PILLARS,
  CapabilityPillar,
  DELIVERY_PIPELINE,
  Language,
} from '../data/content';

interface CapabilityMatrixProps {
  language: Language;
}

export const CapabilityMatrix: React.FC<CapabilityMatrixProps> = ({ language }) => {
  const [activeId, setActiveId] = useState<string>(CAPABILITY_PILLARS[0].id);
  const sectionCopy = BILINGUAL_COPY[language].sections;

  const getCardClasses = (pillar: CapabilityPillar, isActive: boolean) => {
    const base =
      'group relative flex flex-col justify-between p-8 sm:p-10 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-meridian-ocean';

    if (pillar.theme === 'sage') {
      return `${base} bg-meridian-sage text-white ${
        isActive ? 'ring-2 ring-inset ring-white/50' : 'hover:bg-[#497866]'
      }`;
    }

    if (pillar.theme === 'navy') {
      return `${base} bg-meridian-navy text-white ${
        isActive ? 'ring-2 ring-inset ring-meridian-sage' : 'hover:bg-[#092E44]'
      }`;
    }

    return `${base} bg-white text-meridian-navy border border-meridian-navy/10 ${
      isActive ? 'ring-2 ring-inset ring-meridian-ocean' : 'hover:bg-meridian-surface'
    }`;
  };

  return (
    <section id="capabilities" className="w-full scroll-mt-20 bg-meridian-surface pt-10 sm:pt-12">
      {language === 'fj' && (
        <div className="mx-auto max-w-7xl px-6 pb-6 lg:px-10">
          <p className="border-l-2 border-meridian-sage bg-white px-4 py-3 text-xs leading-relaxed text-meridian-slate">
            {sectionCopy.englishDetailsNote}
          </p>
        </div>
      )}

      {/* 3x2 Alternating Checkerboard Grid */}
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITY_PILLARS.map((pillar) => {
            const isActive = activeId === pillar.id;
            const isDark = pillar.theme === 'sage' || pillar.theme === 'navy';

            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveId(pillar.id)}
                onMouseEnter={() => setActiveId(pillar.id)}
                aria-pressed={isActive}
                className={getCardClasses(pillar, isActive)}
              >
                <div>
                  <span
                    className={`font-heading text-xs font-bold tracking-[0.16em] ${
                      isDark ? 'text-white/75' : 'text-meridian-sage'
                    }`}
                  >
                    {pillar.number}
                  </span>

                  <h2
                    className={`mt-3 font-heading text-xl font-bold leading-snug sm:text-2xl ${
                      isDark ? 'text-white' : 'text-meridian-navy'
                    }`}
                  >
                    {pillar.title}
                  </h2>

                  <ul
                    className={`mt-4 space-y-2 text-sm leading-snug sm:text-[15px] ${
                      isDark ? 'text-white/90' : 'text-meridian-slate'
                    }`}
                  >
                    {pillar.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-1.5 w-1.5 shrink-0 ${
                            isDark ? 'bg-meridian-sage-tint' : 'bg-meridian-sage'
                          }`}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Highlighted Walkaway Box */}
                <div
                  className={`mt-6 rounded-sm border p-4 transition-all duration-200 ${
                    isActive
                      ? isDark
                        ? 'border-white/30 bg-black/20 text-white'
                        : 'border-meridian-ocean/30 bg-meridian-sage-tint text-meridian-navy'
                      : isDark
                      ? 'border-white/15 bg-black/10 text-white/85'
                      : 'border-meridian-navy/10 bg-meridian-surface text-meridian-slate'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isDark ? 'text-meridian-sage-tint' : 'text-meridian-ocean'
                      }`}
                    />
                    <p className="text-xs font-medium leading-relaxed sm:text-[13px]">
                      {pillar.walkaway}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Slim Horizontal 4-Step Delivery Pipeline Strip */}
      <div className="w-full border-y border-meridian-navy/10 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-10">
          <div className="flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
            {DELIVERY_PIPELINE.map((item, idx) => (
              <React.Fragment key={item.step}>
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-meridian-navy font-heading text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <span className="text-sm font-semibold text-meridian-navy">{item.label}</span>
                </div>
                {idx < DELIVERY_PIPELINE.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden h-4 w-4 shrink-0 text-meridian-sage lg:block"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
