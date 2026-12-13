import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { InquiryTab, Language } from './data/content';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CapabilityProfileModal } from './components/CapabilityProfileModal';
import { HomePage } from './pages/HomePage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { TrackRecordPage } from './pages/TrackRecordPage';
import { TeamContactPage } from './pages/TeamContactPage';

const SITE_ORIGIN = 'https://meridiansolutionsfiji.com';

const PAGE_METADATA: Record<string, { title: string; description: string; canonicalPath: string }> =
  {
    '/': {
      title:
        'Meridian Solutions PTE Limited | Web & AI Software, ICT Training & Governance Advisory in Fiji',
      description:
        'Meridian Solutions PTE Limited delivers web and AI software solutions, ICT training, technical support, MSME grant readiness, and governance advisory across Cakaudrove, Vanua Levu, and Fiji.',
      canonicalPath: '/',
    },
    '/capabilities': {
      title: 'What We Do | Meridian Solutions PTE Limited',
      description:
        'Explore our six service pillars: financial management and grant readiness, self-managed websites and digital branding, tour guiding, food safety, hospitality, and governance resilience across Fiji.',
      canonicalPath: '/capabilities',
    },
    '/track-record': {
      title: 'Our Work & Local Tools | Meridian Solutions PTE Limited',
      description:
        'Proven outcomes across Vanua Levu and Fiji: 50+ MSME grant applications, 139 villages via SVTC, LTA licensing, Vualiku XP eco-tourism directory, and the Volau lunar platform.',
      canonicalPath: '/track-record',
    },
    '/contact': {
      title: 'Team & Talk | Meridian Solutions PTE Limited',
      description:
        'Meet our Cakaudrove, Vanua Levu team and contact Meridian Solutions PTE Limited for web & AI software, ICT training, technical support, or governance advisory in Fiji.',
      canonicalPath: '/contact',
    },
  };

export const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [inquiryTab, setInquiryTab] = useState<InquiryTab>('donor');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const meta = PAGE_METADATA[location.pathname] ?? PAGE_METADATA['/'];
    const canonicalUrl = `${SITE_ORIGIN}${meta.canonicalPath}`;
    document.title = meta.title;

    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.href = canonicalUrl;
    }

    const descriptionEl = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descriptionEl) {
      descriptionEl.content = meta.description;
    }

    const ogUrlEl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrlEl) {
      ogUrlEl.content = canonicalUrl;
    }

    const ogTitleEl = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitleEl) {
      ogTitleEl.content = meta.title;
    }

    const ogDescEl = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescEl) {
      ogDescEl.content = meta.description;
    }

    const twitterUrlEl = document.querySelector<HTMLMetaElement>('meta[name="twitter:url"]');
    if (twitterUrlEl) {
      twitterUrlEl.content = canonicalUrl;
    }

    const twitterTitleEl = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    if (twitterTitleEl) {
      twitterTitleEl.content = meta.title;
    }

    const twitterDescEl = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:description"]'
    );
    if (twitterDescEl) {
      twitterDescEl.content = meta.description;
    }

    // Sync inquiry tab when routed with ?tab=msme|donor|digital
    const params = new URLSearchParams(location.search);
    const tabParam = params.get('tab');
    if (tabParam === 'donor' || tabParam === 'msme' || tabParam === 'digital') {
      setInquiryTab(tabParam);
    }

    if (location.hash) {
      const targetId = location.hash.slice(1);
      const el = document.getElementById(targetId);
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    if (typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.search, location.hash]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-meridian-slate">
      <div className={`flex min-h-screen flex-col ${profileModalOpen ? 'print:hidden' : ''}`}>
        <Navbar
          language={language}
          onLanguageChange={setLanguage}
          onOpenProfileModal={() => setProfileModalOpen(true)}
        />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<HomePage language={language} onSelectInquiry={setInquiryTab} />}
            />
            <Route
              path="/capabilities"
              element={<CapabilitiesPage language={language} onSelectInquiry={setInquiryTab} />}
            />
            <Route path="/track-record" element={<TrackRecordPage language={language} />} />
            <Route
              path="/contact"
              element={
                <TeamContactPage
                  language={language}
                  activeTab={inquiryTab}
                  onTabChange={setInquiryTab}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer onOpenProfileModal={() => setProfileModalOpen(true)} />
      </div>

      <CapabilityProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
      />
    </div>
  );
};

export default App;
