import React from 'react';
import { BILINGUAL_COPY, Language } from '../data/content';
import { PageBanner } from '../components/PageBanner';
import { TrackRecord } from '../components/TrackRecord';

interface TrackRecordPageProps {
  language: Language;
}

export const TrackRecordPage: React.FC<TrackRecordPageProps> = ({ language }) => {
  const copy = BILINGUAL_COPY[language].sections;

  return (
    <>
      <PageBanner
        eyebrow={copy.trackEyebrow}
        title={
          language === 'fj'
            ? 'Cakacaka sa Rawati kei na Parokaramu Vakatekinolaji'
            : 'Track Record & Proprietary Digital Platforms'
        }
        subtitle={
          language === 'fj'
            ? 'iVakadinadina ni veiqaravi e Cakaudrove, Macuata, kei Bua vata kei Vualiku XP kei na Volau.'
            : 'Certified grant outcomes, multi-province community advisory, and self-managed digital infrastructure including Vualiku XP and the live Volau seasonal & lunar engine.'
        }
      />

      <TrackRecord language={language} />
    </>
  );
};
