import React from 'react';
import { BILINGUAL_COPY, InquiryTab, Language } from '../data/content';
import { PageBanner } from '../components/PageBanner';
import { GroundTeam } from '../components/GroundTeam';
import { ContactDispatch } from '../components/ContactDispatch';
import { SectionDividerMotif } from '../components/BrandMotifs';

interface TeamContactPageProps {
  language: Language;
  activeTab: InquiryTab;
  onTabChange: (tab: InquiryTab) => void;
}

export const TeamContactPage: React.FC<TeamContactPageProps> = ({
  language,
  activeTab,
  onTabChange,
}) => {
  const copy = BILINGUAL_COPY[language].sections;

  return (
    <>
      <PageBanner
        eyebrow={copy.teamEyebrow}
        title={
          language === 'fj'
            ? 'Timi ni Cakacaka kei na Veitaratara Vakadodonu'
            : 'Ground Team & Direct Dispatch'
        }
        subtitle={
          language === 'fj'
            ? 'O ira na iliuliu ni veiqaravi e Vanua Levu kei na nomuni sala ni veitaratara ki na Youth Dream Center, Nabalebale.'
            : 'Meet our directors, senior ICT/AI consultant, and associate lead trainers, or dispatch an inquiry directly to our headquarters in Nabalebale Village, Wailevu East.'
        }
      />

      <GroundTeam language={language} />
      <SectionDividerMotif />
      <ContactDispatch language={language} activeTab={activeTab} onTabChange={onTabChange} />
    </>
  );
};
