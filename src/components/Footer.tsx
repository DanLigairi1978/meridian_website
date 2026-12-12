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
              Meridian Solutions Pte Limited — Grassroots to commercial readiness across
              Cakaudrove, Macuata, and Bua Provinces, Vanua Levu, Fiji.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-meridian-sage-tint">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/capabilities" className="transition-colors hover:text-white">
                  6-Pillar Capabilities
                </Link>
              </li>
              <li>
                <Link to="/track-record" className="transition-colors hover:text-white">
                  Advisory Track Record
                </Link>
              </li>
              <li>
                <Link to="/track-record#platforms" className="transition-colors hover:text-white">
                  Vualiku XP &amp; Volau
                </Link>
              </li>
              <li>
                <Link to="/contact#team" className="transition-colors hover:text-white">
                  Ground Team &amp; Contact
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
              Vanua Levu Headquarters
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
          <p>Nabalebale Village, Wailevu East, Cakaudrove, Fiji · Built for Low-Bandwidth Access</p>
        </div>
      </div>
    </footer>
  );
};
