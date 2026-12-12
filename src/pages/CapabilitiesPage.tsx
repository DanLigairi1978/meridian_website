import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BILINGUAL_COPY, InquiryTab, Language } from '../data/content';
import { PageBanner } from '../components/PageBanner';
import { CapabilityMatrix } from '../components/CapabilityMatrix';

interface CapabilitiesPageProps {
  language: Language;
  onSelectInquiry: (tab: InquiryTab) => void;
}

export const CapabilitiesPage: React.FC<CapabilitiesPageProps> = ({
  language,
  onSelectInquiry,
}) => {
  const navigate = useNavigate();
  const copy = BILINGUAL_COPY[language];

  const handleDispatch = (tab: InquiryTab) => {
    onSelectInquiry(tab);
    navigate(`/contact?tab=${tab}#contact`);
  };

  return (
    <>
      <PageBanner
        eyebrow={copy.sections.capabilitiesEyebrow}
        title={copy.sections.capabilitiesHeading}
        subtitle={
          language === 'fj'
            ? 'Vuli vaka-Viti kei na vaka-Valagi, rejisita vakalawa, kei na veiqaravi vakabisinisi e Vanua Levu.'
            : 'Six practical commercial capability pillars backed by bilingual workbooks, on-site audits, and live compliance delivery across Northern Fiji.'
        }
      />

      <CapabilityMatrix language={language} />

      {/* Bottom Action Strip */}
      <section className="w-full bg-white py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 border border-meridian-navy/10 bg-meridian-surface px-6 py-8 sm:px-10 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-meridian-sage">
              {language === 'fj' ? 'TEKIVU NIKUA' : 'START A READINESS ENGAGEMENT'}
            </p>
            <h2 className="mt-1.5 font-heading text-xl font-bold text-meridian-navy sm:text-2xl">
              {language === 'fj'
                ? 'Vakarautaka na nomuni bisinisi se porokaramu e Vanua Levu'
                : 'Need grant readiness, compliance, or a commissioned training rollout?'}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleDispatch('msme')}
              className="inline-flex items-center gap-2 border-2 border-meridian-navy bg-white px-5 py-3 text-sm font-semibold text-meridian-navy transition-colors hover:bg-meridian-navy hover:text-white"
            >
              {copy.hero.ctaMsme}
            </button>
            <button
              type="button"
              onClick={() => handleDispatch('donor')}
              className="inline-flex items-center gap-2 bg-meridian-ocean px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-meridian-ocean-hover"
            >
              <span>{copy.hero.ctaDonor}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
