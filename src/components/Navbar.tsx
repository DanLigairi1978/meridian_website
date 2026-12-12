import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FileText, Menu, X } from 'lucide-react';
import { BILINGUAL_COPY, Language } from '../data/content';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenProfileModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onLanguageChange,
  onOpenProfileModal,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = BILINGUAL_COPY[language].nav;

  const navLinks = [
    { to: '/', label: copy.home, end: true },
    { to: '/capabilities', label: copy.capabilities, end: false },
    { to: '/track-record', label: copy.trackRecord, end: false },
    { to: '/contact', label: copy.teamContact, end: false },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-meridian-navy/10 bg-white">
      <div className="mx-auto flex h-20 max-w-[1440px] items-stretch justify-between pl-4 sm:pl-6 lg:pl-10">
        {/* Flush-left Logo Lockup */}
        <Link
          to="/"
          onClick={handleLinkClick}
          className="flex shrink-0 items-center py-2 pr-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-meridian-ocean"
          aria-label="Meridian Solutions Pte Limited — Home"
        >
          <img
            src="/assets/meridian-logo.jpg"
            alt="Meridian Solutions Pte Limited"
            className="meridian-logo-blend h-11 w-auto object-contain sm:h-12 md:h-14"
            width={220}
            height={56}
          />
        </Link>

        {/* Centered Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-stretch gap-6 lg:flex xl:gap-8"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `inline-flex items-center border-b-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'border-meridian-ocean text-meridian-ocean'
                    : 'border-transparent text-meridian-navy hover:text-meridian-ocean'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls: Bilingual Toggle + Flush-Right Deep Navy CTA Block */}
        <div className="hidden items-stretch lg:flex">
          <div className="flex items-center pr-5">
            <div
              className="inline-flex items-center rounded-sm border border-meridian-navy/15 bg-meridian-surface p-0.5 text-xs font-semibold"
              role="group"
              aria-label="Language toggle"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={language === 'en'}
                className={`rounded-sm px-2.5 py-1 transition-colors ${
                  language === 'en'
                    ? 'bg-meridian-navy text-white'
                    : 'text-meridian-navy/70 hover:text-meridian-navy'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('fj')}
                aria-pressed={language === 'fj'}
                className={`rounded-sm px-2.5 py-1 transition-colors ${
                  language === 'fj'
                    ? 'bg-meridian-navy text-white'
                    : 'text-meridian-navy/70 hover:text-meridian-navy'
                }`}
              >
                FJ
              </button>
            </div>
          </div>

          {/* Flush-right solid Deep Navy CTA Block matching reference layout */}
          <button
            type="button"
            onClick={onOpenProfileModal}
            className="flex items-center gap-2.5 bg-meridian-navy px-6 text-sm font-semibold text-white transition-colors hover:bg-meridian-ocean focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white xl:px-7"
          >
            <FileText className="h-4 w-4 text-meridian-sage-tint" />
            <span>{copy.profileCta}</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 pr-4 sm:pr-6 lg:hidden">
          <div
            className="inline-flex items-center rounded-sm border border-meridian-navy/15 bg-meridian-surface p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Mobile language toggle"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`rounded-sm px-2 py-1 transition-colors ${
                language === 'en' ? 'bg-meridian-navy text-white' : 'text-meridian-navy/70'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('fj')}
              aria-pressed={language === 'fj'}
              className={`rounded-sm px-2 py-1 transition-colors ${
                language === 'fj' ? 'bg-meridian-navy text-white' : 'text-meridian-navy/70'
              }`}
            >
              FJ
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-meridian-navy/15 text-meridian-navy hover:bg-meridian-surface"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-meridian-navy/10 bg-white lg:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col divide-y divide-meridian-navy/10 px-4 py-2 sm:px-6"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `py-3.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'font-semibold text-meridian-ocean'
                      : 'text-meridian-navy hover:text-meridian-ocean'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="p-4 pt-2 sm:px-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenProfileModal();
              }}
              className="flex w-full items-center justify-center gap-2 bg-meridian-navy px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-meridian-ocean"
            >
              <FileText className="h-4 w-4" />
              <span>{copy.profileCta}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
