import React from 'react';
import { BILINGUAL_COPY, Language, TEAM_MEMBERS } from '../data/content';

interface GroundTeamProps {
  language: Language;
}

export const GroundTeam: React.FC<GroundTeamProps> = ({ language }) => {
  const copy = BILINGUAL_COPY[language].sections;

  return (
    <section id="team" className="w-full scroll-mt-20 border-t border-meridian-navy/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.16em] text-meridian-sage">
            {copy.teamEyebrow}
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-meridian-navy sm:text-3xl lg:text-4xl">
            {copy.teamHeading}
          </h2>
        </div>

        {/* Balanced 3x2 Responsive Grid (3 cols desktop, 2 cols tablet, 1 col mobile) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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

                  <h3 className="mt-4 font-heading text-xl font-bold text-meridian-navy">
                    {member.name}
                  </h3>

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
