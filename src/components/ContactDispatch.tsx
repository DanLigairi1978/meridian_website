import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { BILINGUAL_COPY, CONTACT_DETAILS, InquiryTab, Language } from '../data/content';

interface ContactDispatchProps {
  language: Language;
  activeTab: InquiryTab;
  onTabChange: (tab: InquiryTab) => void;
}

const TAB_ORDER: InquiryTab[] = ['donor', 'msme', 'digital'];

type ProvinceKey = 'cakaudrove' | 'macuata' | 'bua';

const PROVINCE_INFO: Record<ProvinceKey, { name: string; focus: string; hubs: string }> = {
  cakaudrove: {
    name: 'Cakaudrove Province (Home Base)',
    focus: 'Our home base at the Youth Dream Center in Nabalebale Village, Wailevu East.',
    hubs: 'Savusavu · Wailevu East · Natewa · Taveuni · 15 Districts / 139 SVTC Villages',
  },
  macuata: {
    name: 'Macuata Province',
    focus: 'Helping small businesses, transport operators, and farm co-ops get registered and grant-ready.',
    hubs: 'Labasa · Seaqaqa · Nadogo · Mali & Coastal Co-ops',
  },
  bua: {
    name: 'Bua Province',
    focus: 'Community eco-tourism, co-op leadership workshops, and getting local hosts online.',
    hubs: 'Nabouwalu · Kubulau · Wainunu · Bua Rural Co-ops',
  },
};

export const ContactDispatch: React.FC<ContactDispatchProps> = ({
  language,
  activeTab,
  onTabChange,
}) => {
  const sectionCopy = BILINGUAL_COPY[language].sections;
  const c = BILINGUAL_COPY[language].contact;

  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [organization, setOrganization] = useState('');
  const [programScope, setProgramScope] = useState('');
  const [selectedChecklistIndices, setSelectedChecklistIndices] = useState<number[]>([1]);
  const [platformType, setPlatformType] = useState('Self-Managed Website');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    tabLabel: string;
    name: string;
    organization: string;
  } | null>(null);
  const [activeProvince, setActiveProvince] = useState<ProvinceKey>('cakaudrove');

  // Reset confirmation/error state when parent switches activeTab (e.g., via Hero CTAs)
  useEffect(() => {
    setSubmittedSummary(null);
    setErrorMessage(null);
  }, [activeTab]);

  const toggleChecklist = (idx: number) => {
    setSelectedChecklistIndices((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || !contactInfo.trim()) {
      setErrorMessage(c.errorMissingName);
      return;
    }

    if (!organization.trim()) {
      setErrorMessage(activeTab === 'donor' ? c.errorMissingOrgDonor : c.errorMissingOrgLocal);
      return;
    }

    const tabLabel = c.tabs[activeTab];
    const trimmedName = fullName.trim();
    const trimmedContact = contactInfo.trim();
    const trimmedOrg = organization.trim();

    const payload: Record<string, string> = {
      _subject: `Meridian Message (${tabLabel}) — ${trimmedOrg}`,
      _template: 'table',
      _captcha: 'false',
      _honey: honeypot,
      'Inquiry Pathway': tabLabel,
      Name: trimmedName,
      'Phone / WhatsApp or Email': trimmedContact,
      'Organization / Business': trimmedOrg,
    };

    if (trimmedContact.includes('@')) {
      payload._replyto = trimmedContact;
    }

    if (activeTab === 'donor') {
      payload['Program Scope & Timeline'] = programScope.trim() || 'Not specified';
    } else if (activeTab === 'msme') {
      const chosen = selectedChecklistIndices
        .map((i) => c.msmeChecklistOptions[i])
        .filter(Boolean);
      payload['Support Needed'] = chosen.length > 0 ? chosen.join(', ') : 'None selected';
    } else if (activeTab === 'digital') {
      payload['Platform Requirement'] = platformType;
    }

    payload['Location & Details'] = notes.trim() || 'Not provided';

    setIsSubmitting(true);
    try {
      const response = await fetch(CONTACT_DETAILS.dispatchEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      if (!response.ok || result?.success === false || result?.success === 'false') {
        throw new Error(result?.message || 'Unable to deliver message right now.');
      }

      setSubmittedSummary({
        tabLabel,
        name: trimmedName,
        organization: trimmedOrg,
      });
    } catch {
      setErrorMessage(c.errorSendFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedSummary(null);
    setFullName('');
    setContactInfo('');
    setOrganization('');
    setProgramScope('');
    setNotes('');
    setErrorMessage(null);
  };

  return (
    <section
      id="contact"
      className="w-full scroll-mt-20 border-t border-meridian-navy/10 bg-white pt-16 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.16em] text-meridian-sage">
            {sectionCopy.contactEyebrow}
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-meridian-navy sm:text-3xl lg:text-4xl">
            {sectionCopy.contactHeading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-meridian-slate sm:text-base">
            {sectionCopy.contactSubhead}
          </p>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Boxed Contact Form */}
          <div className="border border-meridian-navy/10 bg-meridian-surface p-6 sm:p-8 lg:col-span-7">
            {/* Step 1 Selector Tabs */}
            <div className="mb-6">
              <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.14em] text-meridian-navy">
                {c.stepLabel}
              </p>
              <div
                role="tablist"
                aria-label="Inquiry pathway selector"
                className="grid grid-cols-1 gap-2 sm:grid-cols-3"
              >
                {TAB_ORDER.map((tabId) => {
                  const selected = activeTab === tabId;
                  return (
                    <button
                      key={tabId}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        onTabChange(tabId);
                        setSubmittedSummary(null);
                        setErrorMessage(null);
                      }}
                      className={`border px-3 py-2.5 text-xs font-semibold transition-colors sm:text-[13px] ${
                        selected
                          ? 'border-meridian-navy bg-meridian-navy text-white'
                          : 'border-meridian-navy/15 bg-white text-meridian-navy hover:border-meridian-ocean hover:text-meridian-ocean'
                      }`}
                    >
                      {c.tabs[tabId]}
                    </button>
                  );
                })}
              </div>
            </div>

            {submittedSummary ? (
              <div
                role="status"
                className="border border-meridian-sage/40 bg-white p-6 text-meridian-navy"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-meridian-sage" />
                  <div>
                    <h3 className="font-heading text-lg font-bold">
                      {c.successTitlePrefix} — {submittedSummary.tabLabel}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-meridian-slate">
                      {c.successBodyLead} <strong>{submittedSummary.name}</strong> (
                      {submittedSummary.organization}). {c.successBodyMid} {c.successBodyWhatsapp}{' '}
                      <a
                        href={CONTACT_DETAILS.whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-meridian-ocean underline"
                      >
                        {CONTACT_DETAILS.phoneDisplay}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-5 border border-meridian-navy bg-white px-4 py-2 text-xs font-semibold text-meridian-navy transition-colors hover:bg-meridian-navy hover:text-white"
                    >
                      {c.sendAnotherLabel}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Spam honeypot for FormSubmit */}
                <input
                  type="text"
                  name="_honey"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="dispatch-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-meridian-navy"
                    >
                      {c.nameLabel}
                    </label>
                    <input
                      id="dispatch-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={c.namePlaceholder}
                      className="mt-1.5 w-full border border-meridian-navy/15 bg-white px-3.5 py-2.5 text-sm text-meridian-navy placeholder:text-meridian-slate/50 focus:border-meridian-ocean focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dispatch-contact"
                      className="block text-xs font-semibold uppercase tracking-wider text-meridian-navy"
                    >
                      {c.contactLabel}
                    </label>
                    <input
                      id="dispatch-contact"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder={c.contactPlaceholder}
                      className="mt-1.5 w-full border border-meridian-navy/15 bg-white px-3.5 py-2.5 text-sm text-meridian-navy placeholder:text-meridian-slate/50 focus:border-meridian-ocean focus:outline-none"
                    />
                  </div>
                </div>

                {/* Dynamic Tab Fields */}
                {activeTab === 'donor' && (
                  <>
                    <div>
                      <label
                        htmlFor="dispatch-org"
                        className="block text-xs font-semibold uppercase tracking-wider text-meridian-navy"
                      >
                        {c.orgLabels.donor}
                      </label>
                      <input
                        id="dispatch-org"
                        type="text"
                        required
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder={c.orgPlaceholders.donor}
                        className="mt-1.5 w-full border border-meridian-navy/15 bg-white px-3.5 py-2.5 text-sm text-meridian-navy placeholder:text-meridian-slate/50 focus:border-meridian-ocean focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="dispatch-scope"
                        className="block text-xs font-semibold uppercase tracking-wider text-meridian-navy"
                      >
                        {c.donorScopeLabel}
                      </label>
                      <input
                        id="dispatch-scope"
                        type="text"
                        value={programScope}
                        onChange={(e) => setProgramScope(e.target.value)}
                        placeholder={c.donorScopePlaceholder}
                        className="mt-1.5 w-full border border-meridian-navy/15 bg-white px-3.5 py-2.5 text-sm text-meridian-navy placeholder:text-meridian-slate/50 focus:border-meridian-ocean focus:outline-none"
                      />
                    </div>
                  </>
                )}

                {activeTab === 'msme' && (
                  <>
                    <div>
                      <label
                        htmlFor="dispatch-org"
                        className="block text-xs font-semibold uppercase tracking-wider text-meridian-navy"
                      >
                        {c.orgLabels.msme}
                      </label>
                      <input
                        id="dispatch-org"
                        type="text"
                        required
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder={c.orgPlaceholders.msme}
                        className="mt-1.5 w-full border border-meridian-navy/15 bg-white px-3.5 py-2.5 text-sm text-meridian-navy placeholder:text-meridian-slate/50 focus:border-meridian-ocean focus:outline-none"
                      />
                    </div>

                    <fieldset>
                      <legend className="block text-xs font-semibold uppercase tracking-wider text-meridian-navy">
                        {c.msmeChecklistLegend}
                      </legend>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {c.msmeChecklistOptions.map((option, idx) => {
                          const checked = selectedChecklistIndices.includes(idx);
                          return (
                            <label
                              key={idx}
                              className={`flex cursor-pointer items-center gap-2.5 border px-3 py-2 text-xs font-medium transition-colors ${
                                checked
                                  ? 'border-meridian-ocean bg-meridian-sage-tint text-meridian-navy'
                                  : 'border-meridian-navy/15 bg-white text-meridian-slate hover:border-meridian-ocean/50'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleChecklist(idx)}
                                className="h-3.5 w-3.5 accent-meridian-ocean"
                              />
                              <span>{option}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  </>
                )}

                {activeTab === 'digital' && (
                  <>
                    <div>
                      <label
                        htmlFor="dispatch-org"
                        className="block text-xs font-semibold uppercase tracking-wider text-meridian-navy"
                      >
                        {c.orgLabels.digital}
                      </label>
                      <input
                        id="dispatch-org"
                        type="text"
                        required
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder={c.orgPlaceholders.digital}
                        className="mt-1.5 w-full border border-meridian-navy/15 bg-white px-3.5 py-2.5 text-sm text-meridian-navy placeholder:text-meridian-slate/50 focus:border-meridian-ocean focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="dispatch-platform"
                        className="block text-xs font-semibold uppercase tracking-wider text-meridian-navy"
                      >
                        {c.digitalPlatformLabel}
                      </label>
                      <select
                        id="dispatch-platform"
                        value={platformType}
                        onChange={(e) => setPlatformType(e.target.value)}
                        className="mt-1.5 w-full border border-meridian-navy/15 bg-white px-3.5 py-2.5 text-sm text-meridian-navy focus:border-meridian-ocean focus:outline-none"
                      >
                        {c.digitalPlatformOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                <div>
                  <label
                    htmlFor="dispatch-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-meridian-navy"
                  >
                    {c.notesLabel}
                  </label>
                  <textarea
                    id="dispatch-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={c.notesPlaceholder}
                    className="mt-1.5 w-full border border-meridian-navy/15 bg-white px-3.5 py-2.5 text-sm text-meridian-navy placeholder:text-meridian-slate/50 focus:border-meridian-ocean focus:outline-none"
                  />
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700"
                  >
                    {errorMessage}
                  </p>
                )}

                {/* Solid Ocean Blue Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 bg-meridian-ocean px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-meridian-ocean-hover disabled:cursor-not-allowed disabled:opacity-65"
                >
                  <Send className="h-4 w-4" />
                  <span>{isSubmitting ? c.submittingLabel : c.submitLabel}</span>
                </button>
              </form>
            )}
          </div>

          {/* RIGHT COLUMN: Direct Contact Details */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div className="space-y-6 border-l-2 border-meridian-sage pl-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-meridian-sage">
                  {c.phoneHeading}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="inline-flex items-center gap-2 font-heading text-lg font-bold text-meridian-navy transition-colors hover:text-meridian-ocean"
                  >
                    <Phone className="h-4 w-4 text-meridian-ocean" />
                    <span>{CONTACT_DETAILS.phoneDisplay}</span>
                  </a>
                  <a
                    href={CONTACT_DETAILS.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm bg-meridian-sage-tint px-3 py-1 text-xs font-semibold text-meridian-sage transition-colors hover:bg-meridian-sage hover:text-white"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-meridian-sage">
                  {c.emailHeading}
                </p>
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-meridian-navy transition-colors hover:text-meridian-ocean"
                >
                  <Mail className="h-4 w-4 text-meridian-ocean" />
                  <span>{CONTACT_DETAILS.email}</span>
                </a>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-meridian-sage">
                  {c.hqHeading}
                </p>
                <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-meridian-slate">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-meridian-ocean" />
                  <span>{CONTACT_DETAILS.headquarters}</span>
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-meridian-sage">
                  {c.coverageHeading}
                </p>
                <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-meridian-slate">
                  <Compass className="mt-0.5 h-4 w-4 shrink-0 text-meridian-ocean" />
                  <span>{CONTACT_DETAILS.coverage}</span>
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-meridian-sage">
                  {c.socialHeading}
                </p>
                <a
                  href={CONTACT_DETAILS.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Meridian Solutions PTE Limited on LinkedIn"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-meridian-navy transition-colors hover:text-meridian-ocean"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="border border-meridian-navy/10 bg-meridian-navy p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-meridian-sage-tint">
                {c.bilingualCardHeading}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/85">{c.bilingualCardBody}</p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM VISUAL: Interactive SVG Regional Locator Map of Vanua Levu */}
      <div className="mt-16 w-full border-t border-meridian-navy/10 bg-meridian-surface">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Interactive Stylized Vanua Levu SVG Map */}
            <div className="relative overflow-hidden border border-meridian-navy/15 bg-[#EAF2F5] p-4 sm:p-6 lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-meridian-navy">
                  {c.mapTitle}
                </span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Nabalebale+Village+Wailevu+East+Cakaudrove+Vanua+Levu+Fiji"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-meridian-ocean hover:underline"
                >
                  <span>{c.openMapsLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <svg
                viewBox="0 0 760 300"
                role="img"
                aria-label="Map of Vanua Levu showing Bua, Macuata, and Cakaudrove provinces with pin at Nabalebale Village, Wailevu East"
                className="h-auto w-full"
              >
                {/* Subtle nautical grid lines */}
                <g stroke="#0B3954" strokeOpacity="0.08" strokeWidth="1">
                  <line x1="0" y1="75" x2="760" y2="75" />
                  <line x1="0" y1="150" x2="760" y2="150" />
                  <line x1="0" y1="225" x2="760" y2="225" />
                  <line x1="190" y1="0" x2="190" y2="300" />
                  <line x1="380" y1="0" x2="380" y2="300" />
                  <line x1="570" y1="0" x2="570" y2="300" />
                </g>

                {/* Bua Province (West Vanua Levu) */}
                <path
                  d="M75 190 L130 145 L210 135 L230 190 L195 235 L110 240 Z"
                  fill={activeProvince === 'bua' ? '#548673' : '#C5DDD3'}
                  stroke="#0B3954"
                  strokeWidth="1.5"
                  className="cursor-pointer transition-colors"
                  onClick={() => setActiveProvince('bua')}
                />

                {/* Macuata Province (North Vanua Levu) */}
                <path
                  d="M210 135 L335 80 L470 55 L525 85 L430 135 L300 155 L230 190 Z"
                  fill={activeProvince === 'macuata' ? '#1B6B93' : '#B7D3E0'}
                  stroke="#0B3954"
                  strokeWidth="1.5"
                  className="cursor-pointer transition-colors"
                  onClick={() => setActiveProvince('macuata')}
                />

                {/* Cakaudrove Province (South & East Vanua Levu + Natewa Peninsula) */}
                <path
                  d="M230 190 L300 155 L430 135 L525 85 L625 65 L560 145 L495 160 L545 205 L445 235 L335 230 Z"
                  fill={activeProvince === 'cakaudrove' ? '#548673' : '#A9CBBF'}
                  stroke="#0B3954"
                  strokeWidth="1.5"
                  className="cursor-pointer transition-colors"
                  onClick={() => setActiveProvince('cakaudrove')}
                />

                {/* Taveuni Island (Cakaudrove) */}
                <path
                  d="M620 185 L665 155 L680 180 L640 235 L615 225 Z"
                  fill={activeProvince === 'cakaudrove' ? '#548673' : '#A9CBBF'}
                  stroke="#0B3954"
                  strokeWidth="1.5"
                  className="cursor-pointer transition-colors"
                  onClick={() => setActiveProvince('cakaudrove')}
                />

                {/* Province Labels */}
                <text
                  x="130"
                  y="200"
                  fill={activeProvince === 'bua' ? '#FFFFFF' : '#0B3954'}
                  fontSize="12"
                  fontWeight="700"
                  className="pointer-events-none select-none"
                >
                  BUA
                </text>
                <text
                  x="355"
                  y="112"
                  fill={activeProvince === 'macuata' ? '#FFFFFF' : '#0B3954'}
                  fontSize="12"
                  fontWeight="700"
                  className="pointer-events-none select-none"
                >
                  MACUATA
                </text>
                <text
                  x="408"
                  y="214"
                  fill={activeProvince === 'cakaudrove' ? '#FFFFFF' : '#0B3954'}
                  fontSize="12"
                  fontWeight="700"
                  className="pointer-events-none select-none"
                >
                  CAKAUDROVE
                </text>
                <text
                  x="632"
                  y="252"
                  fill="#0B3954"
                  fontSize="10"
                  fontWeight="600"
                  className="pointer-events-none select-none"
                >
                  Taveuni
                </text>

                {/* HQ Pin: Nabalebale Village, Wailevu East */}
                <g transform="translate(362, 182)">
                  <line
                    x1="0"
                    y1="0"
                    x2="18"
                    y2="56"
                    stroke="#0B3954"
                    strokeWidth="1.5"
                    strokeDasharray="3 2"
                  />
                  <circle cx="0" cy="0" r="14" fill="#0B3954" fillOpacity="0.18" />
                  <circle cx="0" cy="0" r="6.5" fill="#0B3954" stroke="#FFFFFF" strokeWidth="2" />
                  <rect x="18" y="44" width="225" height="38" rx="2" fill="#0B3954" />
                  <text x="27" y="60" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
                    HQ: Nabalebale Village, Wailevu East
                  </text>
                  <text x="27" y="74" fill="#EDF4F1" fontSize="9">
                    Youth Dream Center · 16.77° S, 179.22° E
                  </text>
                </g>
              </svg>
            </div>

            {/* Interactive Province Details Panel */}
            <div className="space-y-3 lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-meridian-sage">
                {c.selectProvinceLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {(['cakaudrove', 'macuata', 'bua'] as ProvinceKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={activeProvince === key}
                    onClick={() => setActiveProvince(key)}
                    className={`border px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                      activeProvince === key
                        ? 'border-meridian-navy bg-meridian-navy text-white'
                        : 'border-meridian-navy/15 bg-white text-meridian-navy hover:border-meridian-ocean'
                    }`}
                  >
                    {key}
                  </button>
                ))}
              </div>

              <div className="border border-meridian-navy/10 bg-white p-5">
                <h3 className="font-heading text-base font-bold text-meridian-navy">
                  {PROVINCE_INFO[activeProvince].name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-meridian-slate">
                  {PROVINCE_INFO[activeProvince].focus}
                </p>
                <p className="mt-3 border-t border-meridian-navy/10 pt-3 text-xs font-semibold text-meridian-ocean">
                  {PROVINCE_INFO[activeProvince].hubs}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
