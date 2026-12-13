import React, { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  ADVISORY_CASES,
  CAPABILITY_PILLARS,
  CONTACT_DETAILS,
  TEAM_MEMBERS,
  TELEMETRY_METRICS,
} from '../data/content';

interface CapabilityProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CapabilityProfileModal: React.FC<CapabilityProfileModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formalMetrics = TELEMETRY_METRICS.en;

  const handleDownloadBrief = () => {
    const lines = [
      'MERIDIAN SOLUTIONS PTE LIMITED — CAPABILITY PROFILE',
      'Rural Business Advisory, Compliance & Digital Platforms — Vanua Levu, Fiji',
      '=========================================================================',
      '',
      `Headquarters: ${CONTACT_DETAILS.headquarters}`,
      `Phone / WhatsApp: ${CONTACT_DETAILS.phoneDisplay}`,
      `Email: ${CONTACT_DETAILS.email}`,
      `Coverage: ${CONTACT_DETAILS.coverage}`,
      '',
      'KEY METRICS:',
      ...formalMetrics.map((m) => `- ${m.value} ${m.formalLabel}`),
      '',
      'CORE SERVICE PILLARS:',
      ...CAPABILITY_PILLARS.map(
        (p) => `${p.number}. ${p.formalTitle}\n   ${p.formalSummary}\n   ${p.walkaway}`
      ),
      '',
      'TRACK RECORD:',
      ...ADVISORY_CASES.map((c) => `- ${c.title} (${c.metric}): ${c.summary}`),
      '',
      'LEADERSHIP & LEAD CONSULTANTS:',
      ...TEAM_MEMBERS.map((t) => `- ${t.name} — ${t.roleTitle} | ${t.specialty}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Meridian-Solutions-Capability-Profile.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="capability-profile-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-meridian-navy/70 p-4 backdrop-blur-[2px] print:static print:block print:bg-white print:p-0 print:backdrop-blur-none"
      onClick={onClose}
    >
      <div
        id="capability-profile-printable"
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-meridian-navy/20 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-meridian-navy/10 bg-meridian-surface px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="rounded-sm bg-meridian-navy px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Partner Brief
            </span>
            <h2
              id="capability-profile-title"
              className="font-heading text-base font-bold text-meridian-navy sm:text-lg"
            >
              Capability Profile (Printable PDF)
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close capability profile"
            className="inline-flex h-8 w-8 items-center justify-center border border-meridian-navy/15 bg-white text-meridian-navy hover:bg-meridian-navy hover:text-white print:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Printable Profile Body */}
        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-meridian-navy/10 pb-6 sm:flex-row sm:items-center">
            <img
              src="/assets/meridian-logo.jpg"
              alt="Meridian Solutions Pte Limited"
              className="meridian-logo-blend h-12 w-auto object-contain"
            />
            <div className="text-xs text-meridian-slate sm:text-right">
              <p className="font-semibold text-meridian-navy">Meridian Solutions Pte Limited</p>
              <p>Youth Dream Center, Nabalebale Village, Wailevu East</p>
              <p>Cakaudrove, Vanua Levu, Fiji · {CONTACT_DETAILS.phoneDisplay}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {formalMetrics.map((m) => (
              <div key={m.formalLabel} className="bg-meridian-navy p-3.5 text-white">
                <p className="font-heading text-2xl font-extrabold">{m.value}</p>
                <p className="mt-1 text-[11px] text-meridian-sage-tint">{m.formalLabel}</p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-meridian-sage">
              Core Service Pillars (ROC · FRCS · LTA · BCP)
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CAPABILITY_PILLARS.map((p) => (
                <div
                  key={p.id}
                  className="border border-meridian-navy/10 bg-meridian-surface p-3.5"
                >
                  <p className="font-heading text-xs font-bold text-meridian-navy">
                    {p.number}. {p.formalTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-meridian-slate">
                    {p.formalSummary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-meridian-sage">
              Leadership &amp; Lead Consultants
            </h3>
            <ul className="mt-2 grid grid-cols-1 gap-2 text-xs text-meridian-slate sm:grid-cols-2">
              {TEAM_MEMBERS.map((t) => (
                <li key={t.id} className="border-l-2 border-meridian-ocean pl-2.5">
                  <strong className="text-meridian-navy">{t.name}</strong> — {t.roleTitle} (
                  {t.specialty})
                </li>
              ))}
            </ul>
          </div>

          {/* Modal Footer Actions */}
          <div className="flex flex-col gap-3 border-t border-meridian-navy/10 pt-5 sm:flex-row sm:justify-end print:hidden">
            <button
              type="button"
              onClick={handleDownloadBrief}
              className="inline-flex items-center justify-center gap-2 border border-meridian-navy bg-white px-5 py-2.5 text-xs font-semibold text-meridian-navy transition-colors hover:bg-meridian-surface"
            >
              <Download className="h-4 w-4" />
              <span>Download Text Brief</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 bg-meridian-ocean px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-meridian-ocean-hover"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
