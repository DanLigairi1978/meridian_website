import React from 'react';

/**
 * Ultra-subtle geometric network nodes motif inspired by the left half of the Meridian Solutions logo.
 * Opacity kept at 0.05 so it never clutters editorial typography.
 */
export const NetworkNodesMotif: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 320 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none opacity-[0.055] ${className}`}
  >
    <g stroke="#0B3954" strokeWidth="1.2">
      <line x1="28" y1="120" x2="86" y2="54" />
      <line x1="28" y1="120" x2="108" y2="132" />
      <line x1="28" y1="120" x2="66" y2="196" />
      <line x1="86" y1="54" x2="174" y2="32" />
      <line x1="86" y1="54" x2="108" y2="132" />
      <line x1="108" y1="132" x2="174" y2="32" />
      <line x1="108" y1="132" x2="198" y2="112" />
      <line x1="108" y1="132" x2="152" y2="192" />
      <line x1="66" y1="196" x2="152" y2="192" />
      <line x1="174" y1="32" x2="274" y2="48" />
      <line x1="198" y1="112" x2="274" y2="48" />
      <line x1="198" y1="112" x2="254" y2="180" />
      <line x1="152" y1="192" x2="254" y2="180" />
    </g>
    <g fill="#1B6B93">
      <circle cx="28" cy="120" r="5" />
      <circle cx="86" cy="54" r="6" />
      <circle cx="108" cy="132" r="5" />
      <circle cx="66" cy="196" r="5.5" />
      <circle cx="174" cy="32" r="4.5" />
      <circle cx="198" cy="112" r="5" />
      <circle cx="152" cy="192" r="4.5" />
      <circle cx="274" cy="48" r="4" />
      <circle cx="254" cy="180" r="4" />
    </g>
  </svg>
);

/**
 * Ultra-subtle Fijian masi geometric linework motif inspired by the right half of the Meridian Solutions logo.
 * Opacity kept at 0.05 so it remains atmospheric and unobtrusive.
 */
export const MasiPatternMotif: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 320 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none opacity-[0.055] ${className}`}
  >
    <g stroke="#548673" strokeWidth="1.4" strokeLinecap="square">
      <path d="M20 40 L60 20 L100 40 L140 20 L180 40 L220 20 L260 40 L300 20" />
      <path d="M20 64 L60 44 L100 64 L140 44 L180 64 L220 44 L260 64 L300 44" />
      <line x1="20" y1="84" x2="300" y2="84" />
      <rect x="60" y="102" width="36" height="36" transform="rotate(45 78 120)" />
      <rect x="68" y="110" width="20" height="20" transform="rotate(45 78 120)" />
      <rect x="160" y="102" width="36" height="36" transform="rotate(45 178 120)" />
      <rect x="168" y="110" width="20" height="20" transform="rotate(45 178 120)" />
      <rect x="260" y="102" width="36" height="36" transform="rotate(45 278 120)" />
      <rect x="268" y="110" width="20" height="20" transform="rotate(45 278 120)" />
      <line x1="20" y1="158" x2="300" y2="158" />
      <path d="M20 180 L60 200 L100 180 L140 200 L180 180 L220 200 L260 180 L300 200" />
      <path d="M20 204 L60 224 L100 204 L140 224 L180 204 L220 224 L260 204 L300 224" />
    </g>
  </svg>
);

/**
 * Slim editorial section divider combining a single network node + masi chevron accent.
 */
export const SectionDividerMotif: React.FC = () => (
  <div className="w-full overflow-hidden border-t border-meridian-navy/10 bg-meridian-surface/60">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 opacity-40">
      <div className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-meridian-ocean" />
        <span className="h-px w-12 bg-meridian-navy/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-meridian-navy" />
      </div>
      <div className="flex items-center gap-1.5 text-meridian-sage">
        <span className="h-2 w-2 rotate-45 border border-meridian-sage" />
        <span className="h-2 w-2 rotate-45 bg-meridian-sage/40" />
        <span className="h-2 w-2 rotate-45 border border-meridian-sage" />
      </div>
    </div>
  </div>
);
