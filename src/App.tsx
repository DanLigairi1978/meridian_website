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

const PAGE_TITLES: Record<string, string> = {
  '/': 'Meridian Solutions Pte Limited | Grassroots to Commercial Readiness',
  '/capabilities': 'Capabilities | Meridian Solutions Pte Limited',
  '/track-record': 'Track Record & Platforms | Meridian Solutions Pte Limited',
  '/contact': 'Team & Contact | Meridian Solutions Pte Limited',
};

export const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [inquiryTab, setInquiryTab] = useState<InquiryTab>('donor');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.title = PAGE_TITLES[location.pathname] ?? PAGE_TITLES['/'];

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
