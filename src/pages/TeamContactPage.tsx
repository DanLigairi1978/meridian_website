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
  const banner = BILINGUAL_COPY[language].banners;

  return (
    <>
      <PageBanner
        eyebrow={banner.teamEyebrow}
        title={banner.teamTitle}
        subtitle={banner.teamSubtitle}
      />

      <GroundTeam language={language} />
      <SectionDividerMotif />
      <ContactDispatch language={language} activeTab={activeTab} onTabChange={onTabChange} />
    </>
  );
};
