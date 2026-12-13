import React from 'react';
import { BILINGUAL_COPY, Language } from '../data/content';
import { PageBanner } from '../components/PageBanner';
import { TrackRecord } from '../components/TrackRecord';

interface TrackRecordPageProps {
  language: Language;
}

export const TrackRecordPage: React.FC<TrackRecordPageProps> = ({ language }) => {
  const banner = BILINGUAL_COPY[language].banners;

  return (
    <>
      <PageBanner
        eyebrow={banner.trackEyebrow}
        title={banner.trackTitle}
        subtitle={banner.trackSubtitle}
      />

      <TrackRecord language={language} />
    </>
  );
};
