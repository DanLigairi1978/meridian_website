import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, Users } from 'lucide-react';
import { InquiryTab, Language } from '../data/content';
import { HeroAndIntro } from '../components/HeroAndIntro';

interface HomePageProps {
  language: Language;
  onSelectInquiry: (tab: InquiryTab) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ language, onSelectInquiry }) => {
  const isFj = language === 'fj';

  const routeCards = [
    {
      to: '/capabilities',
      icon: Layers,
      eyebrow: isFj ? '6 NA DURU NI VEIQARAVI' : '6-PILLAR CAPABILITY MATRIX',
      title: isFj ? 'Noda Vuku & iVakarau ni Cakacaka' : 'Capabilities & Delivery Pipeline',
      description: isFj
        ? 'Veiqaravi vakailavo, saravanua, veivakasalataki ni kakana, veiqaravi ni vulagi, kei na taqomaki ni bisinisi.'
        : 'Explore our 6 commercial readiness pillars, tangible deliverables, and 4-step on-site Vanua Levu delivery pipeline.',
      cta: isFj ? 'Raica na Noda Vuku' : 'Explore Capabilities',
    },
    {
      to: '/track-record',
      icon: Compass,
      eyebrow: isFj ? 'CAKACAKA SA RAWATI & PAROKARAMU' : 'TRACK RECORD & PLATFORMS',
      title: isFj ? 'iVakadinadina, Vualiku XP & Volau' : 'Advisory Wins & Live Digital Platforms',
      description: isFj
        ? 'NaVualiku, SVTC (139 veikoro), rejisita ni motoka, Vualiku XP kei na kaleda vaka-Viti ni Volau.'
        : 'Review NaVualiku & MTCA grant wins, SVTC’s 139-village rollout, Vualiku XP, and the live Volau lunar telemetry engine.',
      cta: isFj ? 'Raica na Cakacaka sa Rawati' : 'View Track Record & Platforms',
    },
    {
      to: '/contact',
      icon: Users,
      eyebrow: isFj ? 'TIMI NI CAKACAKA & VEITARATARA' : 'GROUND TEAM & DIRECT DISPATCH',
      title: isFj ? 'O Ira na Dauveiqaravi & Kerekere' : 'Meet the Team & Send a Dispatch',
      description: isFj
        ? 'Sota kei na 6 na iliuliu ni veiqaravi ka vakauta vakadodonu mai na nomuni kerekere ki Nabalebale.'
        : 'Meet our 6 Vanua Levu directors, senior consultants, and trainers, or route an inquiry directly to our Cakaudrove HQ.',
      cta: isFj ? 'Veitaratara Mai' : 'Meet Team & Contact Us',
    },
  ];

  return (
    <>
      <HeroAndIntro language={language} onSelectInquiry={onSelectInquiry} />

      {/* Multipage Directory Strip */}
      <section className="w-full bg-meridian-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-meridian-sage">
              {isFj ? 'DOLA NA TABANA' : 'EXPLORE MERIDIAN SOLUTIONS'}
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-meridian-navy sm:text-3xl">
              {isFj
                ? 'Veiqaravi Vakadodonu me baleta na Veikoro e Vanua Levu'
                : 'Navigate Our Advisory Services, Platforms & Ground Team'}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {routeCards.map((card) => {
              const Icon = card.icon;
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
