import React from 'react';
import { MasiPatternMotif, NetworkNodesMotif } from './BrandMotifs';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({ eyebrow, title, subtitle }) => {
  return (
    <section className="relative overflow-hidden border-b border-meridian-navy/10 bg-meridian-navy py-14 text-white sm:py-16">
      <NetworkNodesMotif className="absolute -left-10 top-0 h-48 w-64 opacity-40" />
      <MasiPatternMotif className="absolute -right-10 bottom-0 h-48 w-64 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-meridian-sage-tint">
          {eyebrow}
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
          {subtitle}
        </p>
      </div>
    </section>
  );
};
