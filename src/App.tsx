/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { getJurisdictionBySlug, type RegionName } from './data/jurisdictions';
import { Navbar } from './components/Navbar';
import { GlobalHome } from './components/GlobalHome';
import { CountryDetailPage } from './components/CountryDetailPage';
import { IndiaAdvisoryPage } from './components/IndiaAdvisoryPage';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/MotionPrimitives';

function parseCountrySlugFromUrl(): string | null {
  try {
    const pathname = window.location.pathname;
    const match = pathname.match(/^\/jurisdictions\/([a-z0-9-]+)\/?$/i);
    if (match && getJurisdictionBySlug(match[1].toLowerCase())) {
      return match[1].toLowerCase();
    }
    const hash = window.location.hash;
    const hashMatch = hash.match(/^#\/jurisdictions\/([a-z0-9-]+)\/?$/i);
    if (hashMatch && getJurisdictionBySlug(hashMatch[1].toLowerCase())) {
      return hashMatch[1].toLowerCase();
    }
  } catch {
    return null;
  }
  return null;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const [activeCountrySlug, setActiveCountrySlug] = useState<string | null>(() =>
    parseCountrySlugFromUrl()
  );
  const [pendingRegionOpen, setPendingRegionOpen] = useState<RegionName | null>(null);
  const [pendingScrollTarget, setPendingScrollTarget] = useState<{
    sectionId: string;
    nonce: number;
    fromPageChange: boolean;
  } | null>(null);

  // Sync dark mode class and storage
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('bsg-theme-v2', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [isDark]);

  // Listen for browser back/forward history changes
  useEffect(() => {
    const handlePopState = () => {
      setPendingRegionOpen(null);
      setPendingScrollTarget(null);
      setActiveCountrySlug(parseCountrySlugFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update browser document title dynamically for each country page
  useEffect(() => {
    const activeCountry = activeCountrySlug
      ? getJurisdictionBySlug(activeCountrySlug)
      : undefined;
    if (activeCountry) {
      document.title = `${activeCountry.name} Incorporation & Compliance — BSG BizSetupGlobal`;
    } else {
      document.title = 'BSG BizSetupGlobal — Global Business Setup & Compliance';
    }
  }, [activeCountrySlug]);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleSelectCountry = useCallback((slug: string) => {
    const target = getJurisdictionBySlug(slug);
    if (!target) return;

    setPendingRegionOpen(null);
    setPendingScrollTarget(null);
    if (activeCountrySlug === target.slug) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveCountrySlug(target.slug);
    try {
      window.history.pushState({ country: target.slug }, '', `/jurisdictions/${target.slug}`);
    } catch {
      // Fallback if history pushState is restricted
    }
  }, [activeCountrySlug]);

  const handleNavigateHome = useCallback(
    (sectionId?: string) => {
      const wasOnCountryPage = activeCountrySlug !== null;
      setPendingRegionOpen(null);

      if (wasOnCountryPage) {
        setPendingScrollTarget(
          sectionId ? { sectionId, nonce: Date.now(), fromPageChange: true } : null
        );
        setActiveCountrySlug(null);
        try {
          window.history.pushState({}, '', '/');
        } catch {
          // Ignore restricted history APIs
        }
        return;
      }

      if (sectionId) {
        setPendingScrollTarget({ sectionId, nonce: Date.now(), fromPageChange: false });
      } else {
        setPendingScrollTarget(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activeCountrySlug]
  );

  const handleNavigateToRegion = useCallback(
    (region: RegionName) => {
      setPendingScrollTarget(null);
      setPendingRegionOpen(region);
      if (activeCountrySlug !== null) {
        setActiveCountrySlug(null);
        try {
          window.history.pushState({}, '', '/');
        } catch {
          // Ignore restricted history APIs
        }
      }
    },
    [activeCountrySlug]
  );

  const handleConsumedOpenRegion = useCallback(() => {
    setPendingRegionOpen(null);
  }, []);

  const handleConsumedScrollTarget = useCallback(() => {
    setPendingScrollTarget(null);
  }, []);

  const activeCountry = activeCountrySlug
    ? getJurisdictionBySlug(activeCountrySlug)
    : undefined;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F5F7FA] dark:bg-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] transition-colors duration-300">
        <Navbar
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          activeCountrySlug={activeCountrySlug}
          onNavigateHome={handleNavigateHome}
          onSelectCountry={handleSelectCountry}
        />

        <main className="flex-1">
          <AnimatePresence
            mode="wait"
            onExitComplete={() => {
              if (!pendingScrollTarget && !pendingRegionOpen) {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
              }
            }}
          >
            {activeCountry ? (
              <motion.div
                key={`country-${activeCountry.slug}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeCountry.slug === 'india' ? (
                  <IndiaAdvisoryPage
                    country={activeCountry}
                    onNavigateHome={handleNavigateHome}
                    onNavigateToRegion={handleNavigateToRegion}
                    onSelectCountry={handleSelectCountry}
                  />
                ) : (
                  <CountryDetailPage
                    country={activeCountry}
                    onNavigateHome={handleNavigateHome}
                    onNavigateToRegion={handleNavigateToRegion}
                    onSelectCountry={handleSelectCountry}
                  />
                )}
              </motion.div>
            ) : (
              <motion.div
                key="global-home"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                <GlobalHome
                  isDark={isDark}
                  onSelectCountry={handleSelectCountry}
                  initialOpenRegion={pendingRegionOpen}
                  onConsumedOpenRegion={handleConsumedOpenRegion}
                  pendingScrollTarget={pendingScrollTarget}
                  onConsumedScrollTarget={handleConsumedScrollTarget}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          onNavigateHome={handleNavigateHome}
          onSelectCountry={handleSelectCountry}
        />

        <ScrollToTopButton />
      </div>
    </MotionConfig>
  );
}
