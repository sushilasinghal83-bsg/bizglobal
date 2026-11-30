import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe2,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  FLAGSHIP_JURISDICTIONS,
  GLOBAL_HERO_IMAGE,
  JURISDICTIONS,
  LOCAL_IMAGES,
  REGION_SHOWCASES,
  getJurisdictionBySlug,
  type RegionName,
} from '../data/jurisdictions';
import { ResilientImage } from './ResilientImage';
import { ContactForm } from './ContactForm';
import { GlobalServiceMap } from './GlobalServiceMap';
import {
  EASE_LUX,
  GoldDividerLine,
  Reveal,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
  VIEWPORT_REPEAT,
} from './MotionPrimitives';

interface GlobalHomeProps {
  isDark: boolean;
  onSelectCountry: (slug: string) => void;
  initialOpenRegion?: RegionName | null;
  onConsumedOpenRegion?: () => void;
  pendingScrollTarget?: {
    sectionId: string;
    nonce: number;
    fromPageChange: boolean;
  } | null;
  onConsumedScrollTarget?: () => void;
}

type RegionFilter = 'All' | RegionName;

const SERVICED_COUNTRIES_MARQUEE = [
  { flag: '🇮🇳', name: 'India', slug: 'india' },
  { flag: '🇺🇸', name: 'United States', slug: 'united-states' },
  { flag: '🇬🇧', name: 'United Kingdom', slug: 'united-kingdom' },
  { flag: '🇨🇦', name: 'Canada', slug: 'canada' },
  { flag: '🇦🇪', name: 'United Arab Emirates', slug: 'united-arab-emirates' },
  { flag: '🇸🇬', name: 'Singapore', slug: 'singapore' },
  { flag: '🇹🇭', name: 'Thailand', slug: 'thailand' },
  { flag: '🇵🇭', name: 'Philippines', slug: 'philippines' },
  { flag: '🇻🇳', name: 'Vietnam', slug: 'vietnam' },
  { flag: '🇨🇳', name: 'China', slug: 'china' },
  { flag: '🇭🇰', name: 'Hong Kong', slug: 'hong-kong' },
  { flag: '🇷🇺', name: 'Russia', slug: 'russia' },
  { flag: '🇪🇪', name: 'Estonia', slug: 'estonia' },
  { flag: '🇳🇱', name: 'Netherlands', slug: 'netherlands' },
  { flag: '🇩🇪', name: 'Germany', slug: 'germany' },
  { flag: '🇮🇩', name: 'Indonesia', slug: 'indonesia' },
  { flag: '🇲🇺', name: 'Mauritius', slug: 'mauritius' },
  { flag: '🇦🇺', name: 'Australia', slug: 'australia' },
];

const SERVICES = [
  {
    number: '01.',
    title: 'Business Incorporation',
    description:
      'Private limited companies, LLCs, LLPs, subsidiaries, branch offices, and free-zone entities incorporated directly in any of our 18 global jurisdictions.',
    action: 'Discuss incorporation',
    spanClass: 'lg:col-span-7',
    featured: true,
  },
  {
    number: '02.',
    title: 'Tax Advisory',
    description:
      'Direct and indirect tax, GST, DTAA treaty structuring, transfer pricing, and cross-border tax compliance.',
    action: 'Discuss tax needs',
    spanClass: 'lg:col-span-5',
    featured: false,
  },
  {
    number: '03.',
    title: 'Accounting & Reporting',
    description:
      'Bookkeeping, multi-entity consolidation, management reporting, and Ind AS / IFRS financial statements.',
    action: 'Discuss accounting',
    spanClass: 'lg:col-span-4',
    featured: false,
  },
  {
    number: '04.',
    title: 'Audit & Assurance',
    description:
      'Statutory audit, internal audit, regulatory risk reviews, and agreed-upon assurance procedures.',
    action: 'Discuss audit',
    spanClass: 'lg:col-span-4',
    featured: false,
  },
  {
    number: '05.',
    title: 'Corporate Compliance',
    description:
      'MCA/ROC filings, overseas annual returns, beneficial ownership registers, and unified compliance calendars.',
    action: 'Discuss compliance',
    spanClass: 'lg:col-span-4',
    featured: false,
  },
  {
    number: '06.',
    title: 'Global Expansion',
    description:
      'Multi-country entity formation, cross-border structuring, treaty advisory, and vetted local partner execution wherever you choose to operate.',
    action: 'Plan expansion',
    spanClass: 'lg:col-span-5',
    featured: false,
  },
  {
    number: '07.',
    title: 'Legal & Documentation',
    description:
      'Commercial agreements, intercompany charters, board resolutions, and coordination with local legal counsel.',
    action: 'Discuss documentation',
    spanClass: 'lg:col-span-3',
    featured: false,
  },
  {
    number: '08.',
    title: 'Payroll & Labour Compliance',
    description:
      'Payroll processing support, employment registrations, social security, and recurring statutory withholdings.',
    action: 'Discuss payroll',
    spanClass: 'lg:col-span-4',
    featured: false,
  },
];

const INDIA_CHECKLIST = [
  'Private Limited & Public Limited Company',
  'Wholly Owned Subsidiary (WOS)',
  'One Person Company (OPC) & LLP',
  'Section 8 Non-Profit Company',
  'Branch, Liaison & Project Offices',
  'GIFT City IFSC, Partnership & Proprietorship',
  'PAN, TAN, GST & MCA/ROC compliance',
  'FEMA / RBI ODI & FDI coordination',
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Understand',
    desc: 'We review your business model, promoter shareholding, target jurisdictions, and operational objectives.',
  },
  {
    num: '02',
    title: 'Structure',
    desc: 'We outline optimal entity vehicles, state or free-zone options, DTAA implications, and compliance dependencies.',
  },
  {
    num: '03',
    title: 'Establish',
    desc: 'We coordinate KYC documentation, statutory registry filings, tax IDs, and local professional execution.',
  },
  {
    num: '04',
    title: 'Support',
    desc: 'We manage recurring accounting, corporate tax, VAT/GST, audit readiness, and statutory filings year-round.',
  },
];

const INDUSTRIES = [
  'Technology & IT Services',
  'Startups & Entrepreneurs',
  'Online Gaming & Digital Platforms',
  'Financial & Professional Services',
  'Real Estate & Infrastructure',
  'Trading & Manufacturing',
];

const FAQS = [
  {
    q: 'Can BizSetupGlobal (BSG) assist with setting up a company in India?',
    a: 'Yes. We advise domestic founders and foreign corporations on entity selection (Private Limited, LLP, Wholly Owned Subsidiary, Branch/Liaison Office), MCA SPICe+ filings, PAN/TAN/GST registrations, RBI FEMA FC-GPR filings, and ongoing statutory compliance.',
  },
  {
    q: 'Can a foreign company establish a wholly owned presence in India?',
    a: 'Yes. Most sectors in India permit up to 100% Foreign Direct Investment under the Automatic Route via an Indian Wholly Owned Subsidiary, or through a Branch/Liaison Office subject to RBI eligibility and sector rules.',
  },
  {
    q: 'Do you support company formation and compliance outside India?',
    a: 'Yes. We coordinate international incorporation, state/free-zone selection, and ongoing compliance across 18 global jurisdictions spanning Asia, Europe, North America, the Middle East, Africa, and Oceania alongside vetted local professionals where statutory representation is required.',
  },
  {
    q: 'How long does global incorporation typically take?',
    a: 'Timelines vary by jurisdiction—from 24–48 hours in the UK or Estonia and 2–4 business days in Singapore, Hong Kong, or Delaware, to 3–6 weeks in notary- or license-based jurisdictions such as Germany, Vietnam, or China.',
  },
  {
    q: 'Can BSG manage ongoing accounting, tax, and compliance after incorporation?',
    a: 'Yes. Depending on your engagement scope, our Chartered Accountants provide bookkeeping, corporate tax returns, GST/VAT filings, statutory audit coordination, payroll support, and annual corporate registry filings under one coordinated relationship.',
  },
];

export function GlobalHome({
  isDark,
  onSelectCountry,
  initialOpenRegion,
  onConsumedOpenRegion,
  pendingScrollTarget,
  onConsumedScrollTarget,
}: GlobalHomeProps) {
  const [heroQuery, setHeroQuery] = useState('');
  const [heroSearchFocused, setHeroSearchFocused] = useState(false);
  const heroSearchRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);

  const [regionFilter, setRegionFilter] = useState<RegionFilter>(
    initialOpenRegion ?? 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRegionModal, setActiveRegionModal] = useState<RegionName | null>(null);
  const [modalSearch, setModalSearch] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // When returning from a country detail page via a region breadcrumb, position at Regions and open that region's popup
  useEffect(() => {
    if (!initialOpenRegion) return;
    setRegionFilter(initialOpenRegion);
    setModalSearch('');

    const el = document.getElementById('global');
    if (el) {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 64);
      window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
    }

    const timer = window.setTimeout(() => {
      setActiveRegionModal(initialOpenRegion);
      onConsumedOpenRegion?.();
    }, 80);

    return () => window.clearTimeout(timer);
  }, [initialOpenRegion, onConsumedOpenRegion]);

  // Reliably navigate straight to a requested home section (e.g. #global-map)
  // both on the home page and immediately after mounting from a country detail page.
  useEffect(() => {
    if (!pendingScrollTarget) return;
    const { sectionId, fromPageChange } = pendingScrollTarget;

    setActiveRegionModal(null);
    setHeroSearchFocused(false);

    let raf1 = 0;
    let raf2 = 0;
    let settleTimer = 0;

    const scrollToTarget = (behavior: ScrollBehavior) => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 64);
      window.scrollTo({ top, behavior });
    };

    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        scrollToTarget(fromPageChange ? ('instant' as ScrollBehavior) : 'smooth');
        if (fromPageChange) {
          settleTimer = window.setTimeout(() => {
            scrollToTarget('smooth');
            onConsumedScrollTarget?.();
          }, 120);
        } else {
          onConsumedScrollTarget?.();
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      if (settleTimer) window.clearTimeout(settleTimer);
    };
  }, [pendingScrollTarget, onConsumedScrollTarget]);

  // Subtle GPU-accelerated scroll parallax on Hero skyline
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(heroScrollProgress, [0, 1], ['0%', '14%']);
  const heroBgScale = useTransform(heroScrollProgress, [0, 1], [1.02, 1.1]);
  const heroOrbitY = useTransform(heroScrollProgress, [0, 1], ['0%', '22%']);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        heroSearchRef.current &&
        !heroSearchRef.current.contains(event.target as Node)
      ) {
        setHeroSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const heroMatches = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return FLAGSHIP_JURISDICTIONS.slice(0, 6);
    return JURISDICTIONS.filter((country) => {
      if (country.name.toLowerCase().includes(q)) return true;
      if (country.region.toLowerCase().includes(q)) return true;
      if (country.capitalHub.toLowerCase().includes(q)) return true;
      if (country.isoCode.toLowerCase() === q) return true;
      if (
        country.states.some(
          (st) =>
            st.name.toLowerCase().includes(q) ||
            st.hubCity.toLowerCase().includes(q)
        )
      ) {
        return true;
      }
      return false;
    }).slice(0, 6);
  }, [heroQuery]);

  const handleHeroSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (heroMatches.length > 0) {
      setHeroSearchFocused(false);
      onSelectCountry(heroMatches[0].slug);
    }
  };

  const regionCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return REGION_SHOWCASES.map((region) => {
      const allCountries = region.countrySlugs
        .map((slug) => getJurisdictionBySlug(slug))
        .filter((c): c is NonNullable<typeof c> => Boolean(c));

      const matchingCountries = !q
        ? allCountries
        : allCountries.filter((country) => {
            if (region.name.toLowerCase().includes(q)) return true;
            if (region.landmarkLabel.toLowerCase().includes(q)) return true;
            if (country.name.toLowerCase().includes(q)) return true;
            if (country.capitalHub.toLowerCase().includes(q)) return true;
            if (country.isoCode.toLowerCase() === q) return true;
            return country.states.some(
              (st) =>
                st.name.toLowerCase().includes(q) ||
                st.hubCity.toLowerCase().includes(q)
            );
          });

      return {
        ...region,
        allCountries,
        matchingCountries,
      };
    }).filter((r) => !q || r.matchingCountries.length > 0);
  }, [searchQuery]);

  const activeModalData = useMemo(() => {
    if (!activeRegionModal) return null;
    const region = REGION_SHOWCASES.find((r) => r.name === activeRegionModal);
    if (!region) return null;
    const allCountries = region.countrySlugs
      .map((slug) => getJurisdictionBySlug(slug))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
    const q = modalSearch.trim().toLowerCase();
    const countries = !q
      ? allCountries
      : allCountries.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.capitalHub.toLowerCase().includes(q) ||
            c.isoCode.toLowerCase() === q
        );
    return { ...region, allCountries, countries };
  }, [activeRegionModal, modalSearch]);

  // Close region popup on Escape & lock background page scrolling while open
  useEffect(() => {
    if (!activeRegionModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveRegionModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeRegionModal]);

  const openRegionPopup = (regionName: RegionName) => {
    setActiveRegionModal(regionName);
    setModalSearch(searchQuery.trim());
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* ARCHITECTURAL LIGHT-FIRST HERO */}
      <section
        ref={heroSectionRef}
        className="relative z-20 bg-[#FFFFFF] dark:bg-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] border-b border-[#0B1D33]/10 dark:border-[#C9A45C]/20 transition-colors duration-300"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            style={{ y: heroBgY, scale: heroBgScale }}
            className="w-full h-full will-change-transform"
          >
            <ResilientImage
              src={GLOBAL_HERO_IMAGE}
              alt="International financial district glass skyline"
              fallbackLabel="BSG BizSetupGlobal"
              priority
              className="w-full h-full object-cover object-center opacity-15 dark:opacity-35"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#FFFFFF]/95 via-[#F5F7FA]/88 to-[#FFFFFF]/82 dark:from-[#0B1D33]/95 dark:via-[#102B49]/88 dark:to-[#0B1D33]/82"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-arch-grid-light dark:bg-arch-grid-dark opacity-70"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gold-ambient-light dark:bg-gold-ambient animate-ambient-breathe"
          />
          {/* Slowly Rotating Precision Architectural Orbital Rings with Scroll Parallax */}
          <motion.div
            aria-hidden="true"
            style={{ y: heroOrbitY }}
            className="hidden lg:block pointer-events-none absolute -right-40 -top-40 w-[620px] h-[620px] will-change-transform"
          >
            <div className="w-full h-full rounded-full border border-dashed border-[#C9A45C]/30 dark:border-[#C9A45C]/18 animate-orbit-slow" />
          </motion.div>
          <motion.div
            aria-hidden="true"
            style={{ y: heroBgY }}
            className="hidden lg:block pointer-events-none absolute -right-24 -top-24 w-[440px] h-[440px] will-change-transform"
          >
            <div className="w-full h-full rounded-full border border-[#0B1D33]/10 dark:border-[#C9A45C]/12 animate-orbit-reverse" />
          </motion.div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-24">
          <div className="max-w-3xl relative z-20">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.36, ease: EASE_LUX }}
                className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#C9A45C] dark:text-[#E5C987]"
              >
                Global Business Setup &amp; Compliance · Chartered Accountants
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.44, delay: 0.05, ease: EASE_LUX }}
                className="mt-4 font-display text-[clamp(2.45rem,4.9vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#0B1D33] dark:text-[#FFFFFF]"
              >
                Incorporate anywhere.
                <br />
                <span className="text-[#C9A45C] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:via-[#E5C987] dark:to-[#C9A45C] dark:bg-clip-text dark:text-transparent">
                  Stay compliant everywhere.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.42, delay: 0.1, ease: EASE_LUX }}
                className="mt-5 text-base sm:text-lg leading-relaxed text-[#263445] dark:text-[#FFFFFF]/80 max-w-2xl"
              >
                Establish your company directly in any of 18 global jurisdictions—wherever your clients, founders, or markets are—backed by end-to-end tax, accounting, audit, and statutory compliance services.
              </motion.p>

              {/* Interactive Hero Command Search */}
              <motion.div
                ref={heroSearchRef}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.42, delay: 0.15, ease: EASE_LUX }}
                className="mt-7 relative z-30 max-w-xl"
              >
                <form onSubmit={handleHeroSearchSubmit} className="relative">
                  <Search
                    className="w-4 h-4 text-[#C9A45C] dark:text-[#E5C987] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={heroQuery}
                    onFocus={() => setHeroSearchFocused(true)}
                    onChange={(e) => {
                      setHeroQuery(e.target.value);
                      setHeroSearchFocused(true);
                    }}
                    aria-label="Search any of 18 countries to open its detailed page"
                    placeholder="Find a country (e.g. India, USA, UK, UAE, Singapore, Estonia)..."
                    className="w-full pl-11 pr-11 py-3.5 text-sm rounded-xl bg-[#FFFFFF] dark:bg-[#102B49]/90 backdrop-blur-xl text-[#263445] dark:text-[#FFFFFF] placeholder:text-[#263445]/55 dark:placeholder:text-[#FFFFFF]/50 border border-[#0B1D33]/15 dark:border-[#C9A45C]/30 hover:border-[#C9A45C] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C9A45C] transition-all duration-200"
                  />
                  {heroQuery && (
                    <motion.button
                      type="button"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileTap={{ scale: 0.85 }}
                      onClick={() => setHeroQuery('')}
                      aria-label="Clear quick search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#263445]/60 hover:text-[#0B1D33] dark:text-[#FFFFFF]/65 dark:hover:text-[#FFFFFF]"
                    >
                      <X className="w-4 h-4" />
                    </motion.button>
                  )}
                </form>

                {/* Minimalist Floating Command Palette (Country Name + Region Only) */}
                <AnimatePresence>
                  {heroSearchFocused && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.985 }}
                      transition={{ duration: 0.2, ease: EASE_LUX }}
                      className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 rounded-xl bg-[#FFFFFF] dark:bg-[#0B1D33]/98 backdrop-blur-2xl border border-[#C9A45C]/45 shadow-2xl overflow-hidden"
                    >
                      <div className="px-4 py-2.5 bg-[#F5F7FA] dark:bg-[#102B49] border-b border-[#0B1D33]/10 dark:border-white/10 flex items-center justify-between text-[11px] font-mono text-[#263445]/75 dark:text-[#FFFFFF]/70">
                        <span>
                          {heroQuery.trim()
                            ? `Matching countries (${heroMatches.length})`
                            : 'Popular Destinations'}
                        </span>
                        <span className="text-[#C9A45C] dark:text-[#E5C987] font-semibold">
                          {JURISDICTIONS.length} Markets
                        </span>
                      </div>
                      {heroMatches.length === 0 ? (
                        <div className="px-4 py-5 text-sm text-[#263445] dark:text-[#FFFFFF]/80">
                          No country matched &ldquo;{heroQuery}&rdquo;. Try searching by country name or city.
                        </div>
                      ) : (
                        <div className="divide-y divide-[#0B1D33]/8 dark:divide-white/[0.06] max-h-72 overflow-y-auto">
                          {heroMatches.map((country, idx) => (
                            <motion.button
                              key={country.slug}
                              type="button"
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.03, duration: 0.2, ease: EASE_LUX }}
                              whileHover={{ x: 4 }}
                              onClick={() => {
                                setHeroSearchFocused(false);
                                onSelectCountry(country.slug);
                              }}
                              className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F5F7FA] dark:hover:bg-[#102B49]/90 transition-colors group"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="text-lg leading-none shrink-0" aria-hidden="true">
                                  {country.flag}
                                </span>
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-[#0B1D33] dark:text-[#FFFFFF] group-hover:text-[#C9A45C] dark:group-hover:text-[#E5C987] truncate transition-colors">
                                    {country.name}
                                  </p>
                                  <p className="text-xs text-[#263445]/75 dark:text-[#FFFFFF]/65 truncate">
                                    {country.capitalHub} · {country.region}
                                  </p>
                                </div>
                              </div>
                              <ArrowUpRight
                                className="w-4 h-4 text-[#C9A45C] dark:text-[#E5C987] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </motion.button>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Dual Primary Actions */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.4, delay: 0.2, ease: EASE_LUX }}
                className="mt-7 flex flex-wrap items-center gap-3.5"
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                  onClick={() => scrollToSection('global-map')}
                  className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] dark:text-[#0B1D33] bg-[#0B1D33] hover:bg-[#102B49] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987] hover:shadow-[0_12px_28px_-10px_rgba(11,29,51,0.38)] rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-offset-[#0B1D33]"
                >
                  <Globe2 className="w-4 h-4 text-[#E5C987] dark:text-[#0B1D33]" aria-hidden="true" />
                  <span>Explore Animated Global Map</span>
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0B1D33] dark:text-[#FFFFFF] bg-[#FFFFFF] dark:bg-white/[0.04] border border-[#0B1D33]/20 dark:border-white/18 hover:border-[#C9A45C] hover:bg-[#F5F7FA] dark:hover:text-[#E5C987] rounded-xl transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Plan Your Setup</span>
                  <ArrowRight className="w-4 h-4 text-[#C9A45C] dark:text-[#E5C987]" aria-hidden="true" />
                </motion.button>
              </motion.div>
          </div>
        </div>
      </section>

      {/* ANIMATED SERVICED COUNTRIES MARQUEE RIBBON */}
      <div
        aria-label="Serviced countries"
        className="relative bg-[#F5F7FA] dark:bg-[#102B49] border-b border-[#0B1D33]/10 dark:border-[#C9A45C]/18 py-3 overflow-hidden transition-colors duration-300"
      >
        <div className="flex w-max animate-marquee">
          {[...SERVICED_COUNTRIES_MARQUEE, ...SERVICED_COUNTRIES_MARQUEE].map((country, idx) => (
            <motion.button
              key={`${country.slug}-${idx}`}
              type="button"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SNAPPY}
              onClick={() => onSelectCountry(country.slug)}
              className="group mx-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#0B1D33]/65 hover:bg-[#FFFFFF] dark:hover:bg-[#C9A45C]/18 border border-[#0B1D33]/10 dark:border-white/10 hover:border-[#C9A45C] text-xs font-medium text-[#263445] dark:text-[#FFFFFF]/85 hover:text-[#0B1D33] dark:hover:text-[#E5C987] transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <span aria-hidden="true">{country.flag}</span>
              <span>{country.name}</span>
              <ArrowUpRight className="w-3 h-3 text-[#C9A45C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* INTERACTIVE ANIMATED GLOBAL SERVICE MAP */}
      <section
        id="global-map"
        className="relative py-20 sm:py-24 bg-[#FFFFFF] dark:bg-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] scroll-mt-16 overflow-hidden border-b border-[#0B1D33]/10 dark:border-[#C9A45C]/15 transition-colors duration-300"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-arch-grid-light dark:bg-arch-grid-dark opacity-45 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#C9A45C] dark:text-[#E5C987]">
                Live Global Presence
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-[42px] font-semibold tracking-tight leading-[1.1] text-[#0B1D33] dark:text-[#FFFFFF]">
                Where we help you incorporate and stay compliant.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#263445] dark:text-[#FFFFFF]/75 leading-relaxed">
                Every beacon on the globe marks an active BizSetupGlobal market with state options, entity structures, and statutory compliance schedules.
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection('global')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1D33] dark:text-[#E5C987] hover:text-[#C9A45C] dark:hover:text-[#FFFFFF] transition-colors self-start lg:self-auto whitespace-nowrap"
            >
              <span>Explore all 6 regions below</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C9A45C] dark:text-[#E5C987]" aria-hidden="true" />
            </button>
          </Reveal>

          <Reveal once delay={0.06}>
            <GlobalServiceMap
              isDark={isDark}
              onSelectCountry={onSelectCountry}
              activeRegion={regionFilter}
              onChangeRegion={setRegionFilter}
            />
          </Reveal>
        </div>
      </section>

      {/* REGIONAL GALLERY — SHOW ONLY THE 6 REGIONS WITH POPULAR LANDMARK BACKGROUNDS; CLICK OPENS SMOOTH COUNTRY POPUP */}
      <section
        id="global"
        className="relative py-20 sm:py-24 bg-[#F5F7FA] dark:bg-[#102B49]/40 text-[#263445] dark:text-[#FFFFFF] scroll-mt-16 overflow-hidden border-b border-[#0B1D33]/10 dark:border-[#C9A45C]/15 transition-colors duration-300"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-arch-grid-light dark:bg-arch-grid-dark opacity-40 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#C9A45C] dark:text-[#E5C987]">
                BSG Global Regions
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-[#0B1D33] dark:text-[#FFFFFF]">
                Explore by global region.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#263445] dark:text-[#FFFFFF]/75 leading-relaxed">
                Incorporation, tax, and compliance desks organized across 6 global regions.
              </p>
            </div>

            {/* Clean Live Search to locate any region or country */}
            <div className="relative w-full sm:w-80">
              <Search
                className="w-4 h-4 text-[#C9A45C] dark:text-[#E5C987] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter regions by region name, country, or city"
                placeholder="Search region or country..."
                className="w-full pl-10 pr-9 py-2.5 text-sm rounded-xl bg-[#FFFFFF] dark:bg-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] placeholder:text-[#263445]/55 dark:placeholder:text-[#FFFFFF]/50 border border-[#0B1D33]/15 dark:border-white/14 focus:outline-none focus:ring-2 focus:ring-[#C9A45C] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear region search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#263445]/60 hover:text-[#0B1D33] dark:text-[#FFFFFF]/65 dark:hover:text-[#FFFFFF]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </Reveal>

          {/* 6 Photographic Region Cards Only (3x2 Symmetrical Architectural Grid on Desktop) */}
          <AnimatePresence mode="wait">
            {regionCards.length === 0 ? (
              <motion.div
                key="empty-regions"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25, ease: EASE_LUX }}
                className="mt-10 rounded-2xl border border-[#0B1D33]/12 dark:border-white/12 bg-[#FFFFFF] dark:bg-[#0B1D33] p-10 text-center"
              >
                <p className="font-display text-xl font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                  No region matched &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="mt-2 text-sm text-[#263445]/80 dark:text-[#FFFFFF]/75">
                  Try searching any region, country, or major commercial hub across our 18 serviced global markets.
                </p>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSearchQuery('')}
                  className="mt-5 px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] dark:text-[#0B1D33] bg-[#0B1D33] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987] rounded-lg transition-all"
                >
                  Show All 6 Regions
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="regions-gallery"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: EASE_LUX }}
                className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {regionCards.map((region, rIdx) => {
                  const count = searchQuery.trim()
                    ? region.matchingCountries.length
                    : region.allCountries.length;
                  return (
                    <motion.button
                      key={region.code}
                      type="button"
                      layout="position"
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_REPEAT}
                      transition={{
                        delay: Math.min(rIdx * 0.04, 0.2),
                        duration: 0.38,
                        ease: EASE_LUX,
                      }}
                      whileHover={{ y: -6, scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => openRegionPopup(region.name)}
                      aria-label={`Open ${region.name} countries list (${count} ${
                        count === 1 ? 'country' : 'countries'
                      })`}
                      className="group/region relative h-64 sm:h-72 w-full text-left rounded-2xl overflow-hidden border border-[#0B1D33]/12 dark:border-white/14 hover:border-[#C9A45C] bg-[#0B1D33] shadow-[0_14px_34px_-18px_rgba(11,29,51,0.32)] hover:shadow-[0_22px_45px_-20px_rgba(11,29,51,0.42)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                    >
                      {/* Full-bleed Popular Place Background Photo */}
                      <ResilientImage
                        src={region.coverImage}
                        alt={region.coverAlt}
                        fallbackLabel={region.name}
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover/region:scale-110"
                      />

                      {/* Measured Primary Navy Contrast Scrim for crisp white/gold photography text */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0B1D33]/95 via-[#0B1D33]/50 to-[#0B1D33]/18 transition-opacity duration-300 group-hover/region:opacity-90"
                      />

                      {/* Specular Top Gold Hairline on Hover */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-[#E5C987] to-transparent opacity-45 group-hover/region:opacity-100 transition-opacity duration-300"
                      />

                      {/* Top Row: Region Monogram + Popular Landmark Caption */}
                      <div className="relative z-10 p-5 flex items-center justify-between gap-2">
                        <span className="w-10 h-10 rounded-xl grid place-items-center border border-[#C9A45C]/70 bg-[#0B1D33]/80 backdrop-blur-md font-mono text-xs font-semibold text-[#E5C987] tracking-widest shrink-0 transition-transform duration-300 group-hover/region:scale-105">
                          {region.code}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#FFFFFF]/95 drop-shadow-sm">
                          <MapPin className="w-3 h-3 text-[#E5C987]" aria-hidden="true" />
                          <span>{region.landmarkLabel}</span>
                        </span>
                      </div>

                      {/* Bottom Row: Region Name + Country Count + View Prompt */}
                      <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                        <h3 className="font-display text-2xl font-semibold tracking-tight text-[#FFFFFF] group-hover/region:text-[#E5C987] transition-colors duration-200 leading-tight">
                          {region.name}
                        </h3>
                        <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[#FFFFFF]/85">
                          <span className="font-mono tabular-nums">
                            {searchQuery.trim()
                              ? `${count} matching ${count === 1 ? 'country' : 'countries'}`
                              : `${count} ${count === 1 ? 'country' : 'countries'}`}
                          </span>
                          <span className="inline-flex items-center gap-1 font-medium text-[#E5C987] transition-transform duration-200 group-hover/region:translate-x-0.5">
                            <span>View countries</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Smooth Animated Region Countries Pop-Up Modal (Portaled to document.body above all stacking contexts) */}
          {typeof document !== 'undefined' &&
            createPortal(
              <AnimatePresence>
                {activeModalData && (
                  <motion.div
                    key="region-modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    onClick={() => setActiveRegionModal(null)}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#0B1D33]/72 dark:bg-[#0B1D33]/85 backdrop-blur-md"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="region-modal-title"
                  >
                <motion.div
                  key="region-modal-panel"
                  initial={{ opacity: 0, scale: 0.92, y: 26 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 18 }}
                  transition={{ duration: 0.32, ease: EASE_LUX }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-3xl max-h-[86vh] flex flex-col rounded-2xl bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#C9A45C]/50 shadow-2xl overflow-hidden"
                >
                  {/* Specular Gold Top Accent */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-30 h-px bg-gradient-to-r from-transparent via-[#E5C987] to-transparent"
                  />

                  {/* Regional Landmark Hero Banner inside Pop-Up */}
                  <div className="relative h-44 sm:h-48 shrink-0 overflow-hidden bg-[#0B1D33]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeModalData.code}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_LUX }}
                        className="absolute inset-0"
                      >
                        <ResilientImage
                          src={activeModalData.coverImage}
                          alt={activeModalData.coverAlt}
                          fallbackLabel={activeModalData.name}
                          className="w-full h-full object-cover object-center"
                        />
                      </motion.div>
                    </AnimatePresence>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1D33]/95 via-[#0B1D33]/55 to-[#0B1D33]/25"
                    />

                    {/* Close Button */}
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06, rotate: 90 }}
                      whileTap={{ scale: 0.92 }}
                      transition={SPRING_SNAPPY}
                      onClick={() => setActiveRegionModal(null)}
                      aria-label="Close region countries popup"
                      className="absolute top-4 right-4 z-20 w-9 h-9 rounded-xl bg-[#0B1D33]/80 hover:bg-[#102B49] border border-white/20 hover:border-[#E5C987] text-[#FFFFFF] hover:text-[#E5C987] grid place-items-center transition-colors"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </motion.button>

                    {/* Region Header Copy */}
                    <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <span className="w-11 h-11 rounded-xl grid place-items-center border border-[#C9A45C]/75 bg-[#0B1D33]/85 backdrop-blur-md font-mono text-xs font-semibold text-[#E5C987] tracking-widest shrink-0">
                          {activeModalData.code}
                        </span>
                        <div>
                          <div className="flex items-center gap-2 text-xs font-mono text-[#E5C987]">
                            <span>{activeModalData.landmarkLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {activeModalData.allCountries.length}{' '}
                              {activeModalData.allCountries.length === 1
                                ? 'Available Country'
                                : 'Available Countries'}
                            </span>
                          </div>
                          <h3
                            id="region-modal-title"
                            className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFFFF] tracking-tight leading-tight"
                          >
                            {activeModalData.name}
                          </h3>
                        </div>
                      </div>

                      {activeModalData.allCountries.length > 3 && (
                        <div className="relative w-full sm:w-56">
                          <Search
                            className="w-3.5 h-3.5 text-[#E5C987] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                          <input
                            type="text"
                            value={modalSearch}
                            onChange={(e) => setModalSearch(e.target.value)}
                            aria-label={`Filter countries in ${activeModalData.name}`}
                            placeholder={`Filter ${activeModalData.name}...`}
                            className="w-full pl-8 pr-8 py-2 text-xs rounded-lg bg-[#0B1D33]/90 text-[#FFFFFF] placeholder:text-[#FFFFFF]/60 border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#C9A45C]"
                          />
                          {modalSearch && (
                            <button
                              type="button"
                              onClick={() => setModalSearch('')}
                              aria-label="Clear modal search"
                              className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-[#FFFFFF]/70 hover:text-[#FFFFFF]"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Staggered Animated Countries Grid */}
                  <div className="p-6 overflow-y-auto flex-1 bg-[#FFFFFF] dark:bg-[#0B1D33]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${activeModalData.code}-${modalSearch}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: EASE_LUX }}
                      >
                        {activeModalData.countries.length === 0 ? (
                          <div className="py-10 text-center">
                            <p className="font-display text-base font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                              No country in {activeModalData.name} matched &ldquo;{modalSearch}&rdquo;
                            </p>
                            <button
                              type="button"
                              onClick={() => setModalSearch('')}
                              className="mt-3 text-xs font-semibold text-[#C9A45C] dark:text-[#E5C987] hover:underline"
                            >
                              Show all countries in {activeModalData.name}
                            </button>
                          </div>
                        ) : (
                          <div
                            className={`grid gap-3 ${
                              activeModalData.countries.length === 1
                                ? 'grid-cols-1'
                                : 'grid-cols-1 sm:grid-cols-2'
                            }`}
                          >
                            {activeModalData.countries.map((country, idx) => (
                              <motion.button
                                key={country.slug}
                                type="button"
                                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{
                                  delay: Math.min(idx * 0.035, 0.28),
                                  duration: 0.28,
                                  ease: EASE_LUX,
                                }}
                                whileHover={{ y: -3, scale: 1.012 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => {
                                  setActiveRegionModal(null);
                                  onSelectCountry(country.slug);
                                }}
                                className="group relative flex items-center justify-between gap-3.5 px-4 py-3.5 text-left rounded-xl bg-[#F5F7FA] dark:bg-[#102B49] hover:bg-[#FFFFFF] dark:hover:bg-[#102B49]/80 border border-[#0B1D33]/10 dark:border-white/10 hover:border-[#C9A45C] shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                              >
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                />
                                <div className="flex items-center gap-3.5 min-w-0">
                                  <span
                                    className="text-2xl leading-none shrink-0"
                                    aria-hidden="true"
                                  >
                                    {country.flag}
                                  </span>
                                  <div className="min-w-0">
                                    <p className="font-display text-base font-semibold text-[#0B1D33] dark:text-[#FFFFFF] group-hover:text-[#102B49] dark:group-hover:text-[#E5C987] truncate transition-colors">
                                      {country.name}
                                    </p>
                                    <p className="text-xs text-[#263445]/75 dark:text-[#FFFFFF]/65 truncate mt-0.5">
                                      {country.capitalHub}
                                    </p>
                                  </div>
                                </div>
                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C9A45C] dark:text-[#E5C987] shrink-0">
                                  <span className="hidden sm:inline opacity-0 group-hover:opacity-100 transition-opacity">
                                    Open
                                  </span>
                                  <ArrowUpRight
                                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    aria-hidden="true"
                                  />
                                </span>
                              </motion.button>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Seamless Region Switcher Footer inside Pop-Up */}
                  <div className="px-6 py-3.5 bg-[#F5F7FA] dark:bg-[#102B49] border-t border-[#0B1D33]/10 dark:border-white/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
                    {REGION_SHOWCASES.map((r) => {
                      const isCurrent = r.name === activeModalData.name;
                      return (
                        <button
                          key={`modal-switch-${r.code}`}
                          type="button"
                          onClick={() => {
                            setActiveRegionModal(r.name);
                            setModalSearch('');
                          }}
                          className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                            isCurrent
                              ? 'text-[#FFFFFF] dark:text-[#0B1D33] font-semibold'
                              : 'text-[#263445] dark:text-[#FFFFFF]/75 hover:text-[#0B1D33] dark:hover:text-[#E5C987]'
                          }`}
                        >
                          {isCurrent && (
                            <motion.span
                              layoutId="modal-region-switch-pill"
                              transition={SPRING_SNAPPY}
                              className="absolute inset-0 rounded-lg bg-[#0B1D33] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987]"
                            />
                          )}
                          <span className="relative z-10">{r.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>,
              document.body
            )}

          {/* Custom Market Advisory Callout */}
          <Reveal
            delay={0.1}
            className="mt-8 p-5 sm:p-6 rounded-2xl border border-[#C9A45C]/35 bg-[#FFFFFF] dark:bg-[#0B1D33] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <p className="text-sm text-[#263445] dark:text-[#FFFFFF]/80">
              <strong className="text-[#0B1D33] dark:text-[#E5C987] font-semibold">
                Your target market is not listed?
              </strong>{' '}
              Tell us where you plan to establish your business. BSG can assess the requirement and coordinate suitable local professional support.
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SNAPPY}
              onClick={() => scrollToSection('contact')}
              className="btn-gold-shimmer px-4 py-2.5 text-xs font-semibold text-[#0B1D33] bg-gradient-to-r from-[#C9A45C] to-[#E5C987] rounded-lg transition-shadow whitespace-nowrap shrink-0"
            >
              Request Custom Market
            </motion.button>
          </Reveal>
          <p className="mt-4 text-[11px] leading-relaxed text-[#263445]/65 dark:text-[#FFFFFF]/55">
            This directory highlights selected markets and does not imply that BSG has offices, licences, or an established delivery partner in every country. Services are subject to local law, eligibility, due diligence, and confirmation of local professional arrangements.
          </p>
        </div>
      </section>

      {/* INDIA BUSINESS SETUP — ASYMMETRIC ARCHITECTURAL SPOTLIGHT */}
      <section
        id="india"
        className="relative py-20 sm:py-24 bg-[#FFFFFF] dark:bg-[#0B1D33] border-b border-[#0B1D33]/10 dark:border-white/10 scroll-mt-16 overflow-hidden transition-colors duration-300"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-arch-grid-light dark:bg-arch-grid-dark opacity-50 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <Reveal direction="right" className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wide text-[#C9A45C] dark:text-[#E5C987]">
                India Practice · 12 City Presence
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-[#0B1D33] dark:text-[#FFFFFF]">
                Set up in India with a clear statutory roadmap.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#263445] dark:text-[#FFFFFF]/80">
                With offices across 12 Indian cities including Bengaluru, Mumbai, and New Delhi, our Chartered Accountants support both local founders and global companies establishing or operating in India across MCA incorporation, GST, Income Tax, and RBI FEMA regulations.
              </p>

              <StaggerContainer className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3" staggerDelay={0.04}>
                {INDIA_CHECKLIST.map((item) => (
                  <StaggerItem key={item} yOffset={12}>
                    <motion.div
                      whileHover={{ x: 4, borderColor: 'rgba(201, 164, 92, 0.7)' }}
                      transition={SPRING_SNAPPY}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F5F7FA] dark:bg-[#102B49] border border-[#0B1D33]/10 dark:border-white/10 text-xs sm:text-sm font-medium text-[#263445] dark:text-[#FFFFFF]/90 transition-colors"
                    >
                      <Check
                        className="w-4 h-4 text-[#C9A45C] dark:text-[#E5C987] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                  onClick={() => onSelectCountry('india')}
                  className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FFFFFF] dark:text-[#0B1D33] bg-[#0B1D33] hover:bg-[#102B49] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987] hover:shadow-[0_12px_26px_-10px_rgba(11,29,51,0.35)] rounded-xl transition-all whitespace-nowrap shrink-0"
                >
                  <span>Open Full India Guide</span>
                  <ArrowRight className="w-4 h-4 text-[#E5C987] dark:text-[#0B1D33]" aria-hidden="true" />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING_SNAPPY}
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-[#0B1D33] dark:text-[#E5C987] border border-[#0B1D33]/20 dark:border-[#C9A45C]/35 hover:bg-[#F5F7FA] dark:hover:bg-white/5 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  Request India Consultation
                </motion.button>
              </div>
            </Reveal>

            <Reveal
              direction="left"
              delay={0.1}
              className="group lg:col-span-6 relative min-h-[340px] lg:min-h-[450px] overflow-hidden rounded-2xl border border-[#0B1D33]/12 dark:border-[#C9A45C]/25 shadow-xl"
            >
              <ResilientImage
                src={LOCAL_IMAGES.india}
                alt="Mumbai financial district skyline and Bandra-Worli Sea Link at golden hour"
                fallbackLabel="India Practice"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1D33]/88 via-[#0B1D33]/20 to-transparent"
              />
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ delay: 0.12, duration: 0.38, ease: EASE_LUX }}
                className="absolute bottom-5 left-5 right-5 rounded-xl bg-[#0B1D33]/85 backdrop-blur-xl px-4 py-3.5 border border-white/15 text-xs text-[#FFFFFF] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <span className="font-medium">
                  Maharashtra · Karnataka · Delhi NCR · GIFT City IFSC · Tamil Nadu
                </span>
                <span className="font-mono text-[#E5C987] shrink-0">MCA · RBI · GST</span>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* INTEGRATED SERVICES — STAGGERED ASYMMETRIC BENTO GRID */}
      <section
        id="services"
        className="py-20 sm:py-24 bg-[#F5F7FA] dark:bg-[#102B49]/40 border-b border-[#0B1D33]/10 dark:border-white/10 scroll-mt-16 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#C9A45C] dark:text-[#E5C987]">
                What We Do
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-[#0B1D33] dark:text-[#FFFFFF]">
                Integrated services for every business milestone.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#263445] dark:text-[#FFFFFF]/75">
                Unify incorporation, cross-border tax, accounting, statutory audit, and global compliance under one accountable Chartered Accountancy desk.
              </p>
            </div>
            <p className="font-mono text-xs text-[#263445]/70 dark:text-[#FFFFFF]/65 tabular-nums">
              08 Core Advisory Verticals
            </p>
          </Reveal>

          <StaggerContainer
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5"
            staggerDelay={0.045}
          >
            {SERVICES.map((svc) => (
              <StaggerItem key={svc.number} className={svc.spanClass} yOffset={16}>
                <SpotlightCard
                  hoverLift={-5}
                  className={`group relative h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-all duration-200 ${
                    svc.featured
                      ? 'bg-[#0B1D33] text-[#FFFFFF] border border-[#C9A45C]/45 shadow-lg hover:border-[#E5C987]'
                      : 'bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/10 dark:border-white/12 hover:border-[#C9A45C] hover:shadow-lg'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent transition-opacity duration-300 ${
                      svc.featured ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />

                  <div className="relative z-10">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        svc.featured
                          ? 'text-[#E5C987]'
                          : 'text-[#C9A45C] dark:text-[#E5C987]'
                      }`}
                    >
                      {svc.number}
                    </span>
                    <h3
                      className={`mt-2.5 font-display text-xl font-semibold tracking-tight ${
                        svc.featured
                          ? 'text-[#FFFFFF]'
                          : 'text-[#0B1D33] dark:text-[#FFFFFF]'
                      }`}
                    >
                      {svc.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        svc.featured
                          ? 'text-[#FFFFFF]/80 max-w-xl'
                          : 'text-[#263445] dark:text-[#FFFFFF]/75'
                      }`}
                    >
                      {svc.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className={`relative z-10 inline-flex items-center gap-1.5 text-xs font-semibold self-start transition-colors ${
                      svc.featured
                        ? 'text-[#E5C987] hover:text-[#FFFFFF]'
                        : 'text-[#0B1D33] dark:text-[#E5C987] hover:text-[#C9A45C]'
                    }`}
                  >
                    <span>{svc.action}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#C9A45C] dark:text-[#E5C987] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CONNECTED 4-STAGE SPATIAL PROCESS TRACK + ABOUT & SECTORS */}
      <section
        id="about"
        className="py-20 sm:py-24 bg-[#FFFFFF] dark:bg-[#0B1D33] border-b border-[#0B1D33]/10 dark:border-white/10 scroll-mt-16 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div>
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#C9A45C] dark:text-[#E5C987]">
                Our Approach
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1D33] dark:text-[#FFFFFF]">
                A structured path from idea to operation.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#263445] dark:text-[#FFFFFF]/75">
                Clear milestones help you understand every statutory step, who is responsible, and what comes next.
              </p>
            </Reveal>

            <div className="mt-10 relative">
              {/* Self-Drawing Desktop Horizontal Gold Spine */}
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.65, ease: EASE_LUX }}
                className="hidden lg:block origin-left absolute top-6 left-8 right-8 h-px bg-gradient-to-r from-[#C9A45C]/75 via-[#E5C987] to-[#C9A45C]/75"
              />
              <StaggerContainer
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
                staggerDelay={0.055}
              >
                {PROCESS_STEPS.map((step) => (
                  <StaggerItem key={step.num} yOffset={16}>
                    <SpotlightCard
                      hoverLift={-5}
                      className="group relative h-full rounded-2xl bg-[#F5F7FA] dark:bg-[#102B49] border border-[#0B1D33]/10 dark:border-white/12 hover:border-[#C9A45C] p-6 transition-colors"
                    >
                      <motion.div
                        whileHover={{ scale: 1.08, rotate: 2 }}
                        transition={SPRING_SNAPPY}
                        className="relative z-10 w-11 h-11 rounded-xl bg-[#0B1D33] dark:bg-[#0B1D33] border border-[#C9A45C]/65 group-hover:border-[#E5C987] grid place-items-center font-mono text-xs font-semibold text-[#E5C987] tabular-nums transition-colors"
                      >
                        {step.num}
                      </motion.div>
                      <h3 className="relative z-10 mt-4 font-display text-lg font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                        {step.title}
                      </h3>
                      <p className="relative z-10 mt-2 text-sm leading-relaxed text-[#263445] dark:text-[#FFFFFF]/75">
                        {step.desc}
                      </p>
                    </SpotlightCard>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>

          {/* About Practice + Industry Sectors Bento */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-12 border-t border-[#0B1D33]/10 dark:border-white/10">
            <Reveal
              direction="right"
              className="lg:col-span-5 rounded-2xl bg-[#0B1D33] text-[#FFFFFF] border border-[#C9A45C]/35 p-7 sm:p-8 flex flex-col justify-between space-y-5 relative overflow-hidden shadow-lg"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent"
              />
              <div className="space-y-4">
                <p className="text-xs font-semibold tracking-wide text-[#E5C987]">
                  About BizSetupGlobal (BSG)
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#FFFFFF]">
                  Professional insight for ambitious businesses.
                </h2>
                <p className="text-sm leading-relaxed text-[#FFFFFF]/85">
                  BizSetupGlobal (BSG), Chartered Accountants — with professional support by PSMG &amp; Associates, Chartered Accountants — assists founders, SMEs, and international investors with financial, tax, corporate, and regulatory compliance services across India and global markets.
                </p>
                <p className="text-sm leading-relaxed text-[#FFFFFF]/75">
                  Our focus is making domestic and cross-border business establishment transparent, legally disciplined, and seamlessly supported long after incorporation.
                </p>
              </div>
              <div className="pt-4 border-t border-white/12 flex items-center justify-between text-xs text-[#E5C987] font-mono">
                <span>ICAI Professional Standards</span>
                <span>PSMG &amp; Associates</span>
              </div>
            </Reveal>

            <Reveal
              direction="left"
              delay={0.08}
              className="lg:col-span-7 rounded-2xl bg-[#F5F7FA] dark:bg-[#102B49] border border-[#0B1D33]/10 dark:border-white/12 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#C9A45C] dark:text-[#E5C987]">
                  Industry Experience
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0B1D33] dark:text-[#FFFFFF]">
                  Advisory shaped around your operating sector.
                </h3>
                <StaggerContainer className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5" staggerDelay={0.05}>
                  {INDUSTRIES.map((sector, idx) => (
                    <StaggerItem key={sector} yOffset={12}>
                      <motion.div
                        whileHover={{ y: -2, x: 3 }}
                        transition={SPRING_SNAPPY}
                        className="rounded-xl bg-[#FFFFFF] dark:bg-[#0B1D33]/85 border border-[#0B1D33]/10 dark:border-white/10 hover:border-[#C9A45C] px-4 py-3.5 text-sm font-medium text-[#263445] dark:text-[#FFFFFF]/90 flex items-center justify-between gap-3 transition-colors"
                      >
                        <span>{sector}</span>
                        <span className="font-mono text-[11px] font-semibold text-[#C9A45C] dark:text-[#E5C987] tabular-nums">
                          0{idx + 1}
                        </span>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS — SMOOTH ANIMATED ACCORDION */}
      <section className="py-20 sm:py-24 bg-[#F5F7FA] dark:bg-[#102B49]/40 border-b border-[#0B1D33]/10 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-wide text-[#C9A45C] dark:text-[#E5C987]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1D33] dark:text-[#FFFFFF]">
              Planning your business setup?
            </h2>
          </Reveal>

          <StaggerContainer className="mt-8 space-y-3" staggerDelay={0.06}>
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <StaggerItem key={faq.q} yOffset={14}>
                  <div
                    className={`rounded-2xl border transition-colors duration-200 ${
                      isOpen
                        ? 'bg-[#FFFFFF] dark:bg-[#0B1D33] border-[#C9A45C]/65 shadow-sm'
                        : 'bg-[#FFFFFF]/80 dark:bg-[#0B1D33]/65 border-[#0B1D33]/10 dark:border-white/10 hover:border-[#C9A45C]/45'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-4 text-sm sm:text-base font-semibold text-[#0B1D33] dark:text-[#FFFFFF]"
                    >
                      <span>{faq.q}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25, ease: EASE_LUX }}
                        className="shrink-0"
                      >
                        <ChevronDown
                          className="w-4 h-4 text-[#C9A45C] dark:text-[#E5C987]"
                          aria-hidden="true"
                        />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: EASE_LUX }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 sm:px-6 pb-5 text-sm leading-relaxed text-[#263445] dark:text-[#FFFFFF]/75">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* CONTACT HUB — BSG / PSMG OFFICE CARD + VALIDATED 58-COUNTRY FORM */}
      <section
        id="contact"
        className="py-20 sm:py-24 bg-[#FFFFFF] dark:bg-[#0B1D33] scroll-mt-16 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wide text-[#C9A45C] dark:text-[#E5C987]">
              Contact Us
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1D33] dark:text-[#FFFFFF]">
              Let’s discuss your business plans.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#263445] dark:text-[#FFFFFF]/75">
              Share your target jurisdiction, state or free zone preference, and service requirements to receive a structured advisory response.
            </p>
            <GoldDividerLine className="mt-5 max-w-[140px]" />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal
              direction="right"
              className="lg:col-span-5 relative rounded-2xl bg-[#F5F7FA] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-[#C9A45C]/30 text-[#263445] dark:text-[#FFFFFF] p-7 sm:p-8 space-y-5 overflow-hidden shadow-sm"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0B1D33] via-[#C9A45C] to-[#0B1D33]"
              />

              <div className="relative z-10 space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0B1D33] dark:text-[#FFFFFF]">
                    BizSetupGlobal (BSG)
                  </h3>
                  <p className="mt-2 text-sm text-[#263445] dark:text-[#FFFFFF]/80 leading-relaxed">
                    Chartered Accountants
                    <br />
                    Global Business Setup · Tax · Audit · Advisory
                    <br />
                    Professional support by PSMG &amp; Associates, Chartered Accountants
                  </p>
                </div>

                <div className="pt-4 border-t border-[#0B1D33]/10 dark:border-white/12 space-y-2 text-sm">
                  <span className="block text-xs font-semibold text-[#C9A45C] dark:text-[#E5C987]">
                    Direct Advisory Desk
                  </span>
                  <div className="space-y-1.5">
                    <a
                      href="mailto:contact@bizsetupglobal.com"
                      className="block font-mono text-xs sm:text-[13px] font-semibold text-[#0B1D33] dark:text-[#FFFFFF] hover:text-[#9A742B] dark:hover:text-[#E5C987] transition-colors"
                    >
                      contact@bizsetupglobal.com
                    </a>
                    <a
                      href="tel:+919008742316"
                      className="block font-mono text-xs sm:text-[13px] font-semibold text-[#0B1D33] dark:text-[#FFFFFF] hover:text-[#9A742B] dark:hover:text-[#E5C987] transition-colors tabular-nums"
                    >
                      +91 90087 42316
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#0B1D33]/10 dark:border-white/12 space-y-1 text-sm">
                  <span className="block text-xs font-semibold text-[#C9A45C] dark:text-[#E5C987]">
                    Bengaluru Office
                  </span>
                  <p className="text-[#263445] dark:text-[#FFFFFF]/85 leading-relaxed">
                    #428, 1st Floor, 27th Main Road, HSR Layout, Bengaluru – 560 102, Karnataka, India
                  </p>
                </div>

                <div className="pt-4 border-t border-[#0B1D33]/10 dark:border-white/12 space-y-1 text-sm">
                  <span className="block text-xs font-semibold text-[#C9A45C] dark:text-[#E5C987]">
                    Other India Office Locations
                  </span>
                  <p className="text-[#263445] dark:text-[#FFFFFF]/80 leading-relaxed">
                    Mumbai · Bangalore · Chennai · Hyderabad · Kolkata · New Delhi · Lucknow · Ghaziabad · Meerut · Saharanpur · Dehradun · Gwalior
                  </p>
                </div>

                <div className="pt-4 border-t border-[#0B1D33]/10 dark:border-white/12 space-y-1 text-sm">
                  <span className="block text-xs font-semibold text-[#C9A45C] dark:text-[#E5C987]">
                    Practice Website
                  </span>
                  <p className="text-[#0B1D33] dark:text-[#FFFFFF] font-mono text-xs font-semibold">
                    www.psmg.co.in
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal once direction="left" delay={0.08} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
