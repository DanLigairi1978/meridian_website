import React from 'react';
import { BILINGUAL_COPY, Language, TEAM_MEMBERS } from '../data/content';

interface GroundTeamProps {
  language: Language;
}

export const GroundTeam: React.FC<GroundTeamProps> = ({ language }) => {
  const sectionCopy = BILINGUAL_COPY[language].sections;

  return (
    <section
      id="team"
      className="w-full scroll-mt-20 border-t border-meridian-navy/10 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {language === 'fj' && (
          <p className="mb-8 border-l-2 border-meridian-sage bg-meridian-surface px-4 py-3 text-xs leading-relaxed text-meridian-slate">
            {sectionCopy.englishDetailsNote}
          </p>
        )}

        {/* Balanced 3x2 Responsive Grid (3 cols desktop, 2 cols tablet, 1 col mobile) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member) => {
            const isSage = member.accent === 'sage';
            return (
              <article
                key={member.id}
                className="flex flex-col justify-between border border-meridian-navy/10 bg-meridian-surface p-7 transition-colors hover:border-meridian-ocean/40"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-sm px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
                        isSage
                          ? 'bg-meridian-sage-tint text-meridian-sage'
                          : 'bg-meridian-ocean/10 text-meridian-ocean'
                      }`}
                    >
                      {member.roleTitle}
                    </span>
                  </div>

                  <h2 className="mt-4 font-heading text-xl font-bold text-meridian-navy">
                    {member.name}
                  </h2>

                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-meridian-ocean">
                    {member.specialty}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-meridian-slate">{member.bio}</p>
                </div>

                <div
                  className={`mt-6 h-1 w-12 ${
                    isSage ? 'bg-meridian-sage' : 'bg-meridian-ocean'
                  }`}
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
