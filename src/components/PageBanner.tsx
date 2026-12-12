import React from 'react';
import { MasiPatternMotif } from './BrandMotifs';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({ eyebrow, title, subtitle }) => {
  return (
    <section className="relative overflow-hidden border-b border-meridian-navy/10 bg-meridian-navy py-14 text-white sm:py-16">
      {/* Enlarged, background-stripped Meridian motif softly blended into the left hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[90%] overflow-hidden sm:w-[70%] lg:w-[58%]"
        style={{
          WebkitMaskImage:
            'linear-gradient(95deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.65) 48%, rgba(0,0,0,0.18) 78%, rgba(0,0,0,0) 100%)',
          maskImage:
            'linear-gradient(95deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.65) 48%, rgba(0,0,0,0.18) 78%, rgba(0,0,0,0) 100%)',
        }}
      >
        <img
          src="/assets/images/meridian-motif-hero.png"
          alt=""
          className="h-[135%] w-auto max-w-none -translate-x-6 -translate-y-[12%] object-contain opacity-[0.24] mix-blend-screen sm:h-[145%] sm:-translate-x-4"
        />
      </div>

      {/* Soft translucent gradient mix into the navy hero background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-meridian-navy/40 via-meridian-navy/15 to-transparent"
      />

      <MasiPatternMotif className="absolute -right-10 bottom-0 h-48 w-64 opacity-25" />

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
