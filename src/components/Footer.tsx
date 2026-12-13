import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_DETAILS } from '../data/content';

interface FooterProps {
  onOpenProfileModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenProfileModal }) => {
  return (
    <footer className="w-full bg-meridian-navy text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Inverted Logo Lockup on Dark Navy */}
          <div className="md:col-span-5">
            <img
              src="/assets/meridian-logo.jpg"
              alt="Meridian Solutions Pte Limited"
              className="meridian-logo-inverted h-12 w-auto object-contain"
              width={218}
              height={48}
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              Meridian Solutions Pte Limited — Good local businesses, built to last across
              Cakaudrove, Macuata, and Bua Provinces, Vanua Levu, Fiji.
            </p>
            <div className="mt-5">
              <a
                href={CONTACT_DETAILS.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Meridian Solutions PTE Limited on LinkedIn"
                className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-meridian-sage-tint"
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

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-meridian-sage-tint">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/capabilities" className="transition-colors hover:text-white">
                  What We Do
                </Link>
              </li>
              <li>
                <Link to="/track-record" className="transition-colors hover:text-white">
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/track-record#platforms" className="transition-colors hover:text-white">
                  Vualiku XP &amp; Volau
                </Link>
              </li>
              <li>
                <Link to="/contact#team" className="transition-colors hover:text-white">
                  Team &amp; Talk
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenProfileModal}
                  className="text-left transition-colors hover:text-white"
                >
                  Capability Profile (PDF)
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Office Info */}
          <div className="md:col-span-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-meridian-sage-tint">
              Our Vanua Levu Office
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              {CONTACT_DETAILS.headquarters}
            </p>
            <div className="mt-3 space-y-1 text-sm">
              <p>
                <a
                  href={CONTACT_DETAILS.phoneHref}
                  className="font-semibold text-white hover:underline"
                >
                  {CONTACT_DETAILS.phoneDisplay}
                </a>
              </p>
              <p className="text-white/80">
                For enquiries - drop us an email:{' '}
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="font-medium text-meridian-sage-tint underline-offset-2 hover:underline"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Meridian Solutions Pte Limited. All rights reserved.</p>
          <p>Nabalebale Village, Wailevu East, Cakaudrove, Fiji · Built for rural mobile connections</p>
        </div>
      </div>
    </footer>
  );
};
