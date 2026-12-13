import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, Users } from 'lucide-react';
import { BILINGUAL_COPY, InquiryTab, Language } from '../data/content';
import { HeroAndIntro } from '../components/HeroAndIntro';

interface HomePageProps {
  language: Language;
  onSelectInquiry: (tab: InquiryTab) => void;
}

const ICON_MAP = {
  layers: Layers,
  compass: Compass,
  users: Users,
};

export const HomePage: React.FC<HomePageProps> = ({ language, onSelectInquiry }) => {
  const directory = BILINGUAL_COPY[language].homeDirectory;

  return (
    <>
      <HeroAndIntro language={language} onSelectInquiry={onSelectInquiry} />

      {/* Multipage Directory Strip */}
      <section className="w-full bg-meridian-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-meridian-sage">
              {directory.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-meridian-navy sm:text-3xl">
              {directory.heading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {directory.cards.map((card) => {
              const Icon = ICON_MAP[card.icon];
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group flex flex-col justify-between border border-meridian-navy/10 bg-white p-7 transition-colors hover:border-meridian-ocean"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center bg-meridian-sage-tint text-meridian-sage transition-colors group-hover:bg-meridian-ocean group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-5 text-[11px] font-bold tracking-[0.15em] text-meridian-sage">
                      {card.eyebrow}
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-bold text-meridian-navy">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-meridian-slate">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-meridian-ocean group-hover:text-meridian-navy">
                    <span>{card.cta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
