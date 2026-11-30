import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Check,
  Clock,
  Globe2,
  MapPin,
  Scale,
  ShieldCheck,
  Table2,
  Layers,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  JURISDICTIONS,
  REGION_SHOWCASES,
  getJurisdictionBySlug,
  getJurisdictionsForRegion,
  type EntityCategory,
  type Jurisdiction,
  type RegionName,
} from '../data/jurisdictions';
import { ResilientImage } from './ResilientImage';
import { ContactForm } from './ContactForm';
import { IncorporationRoadmap } from './IncorporationRoadmap';
import { useDailyRules } from '../hooks/useDailyRules';
import {
  EASE_LUX,
  GoldDividerLine,
  Reveal,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
  StaggerContainer,
  StaggerItem,
  VIEWPORT_REPEAT,
} from './MotionPrimitives';

interface CountryDetailPageProps {
  country: Jurisdiction;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateToRegion: (region: RegionName) => void;
  onSelectCountry: (slug: string) => void;
}

const SECTION_IDS = [
  'overview-entities',
  'states-breakdown',
  'incorporation-roadmap',
  'compliance-calendar',
  'country-contact',
] as const;

export function CountryDetailPage({
  country,
  onNavigateHome,
  onNavigateToRegion,
  onSelectCountry,
}: CountryDetailPageProps) {
  const [selectedStateId, setSelectedStateId] = useState<string>(
    country.states[0]?.id || ''
  );
  const [stateViewMode, setStateViewMode] = useState<'explorer' | 'compare'>('explorer');
  const [selectedStateForForm, setSelectedStateForForm] = useState<string>(
    country.states[0]?.name || ''
  );
  const [activeSection, setActiveSection] = useState<string>(SECTION_IDS[0]);
  const [activeEntityCategory, setActiveEntityCategory] = useState<'All' | EntityCategory>('All');
  const { rules: dailyRules } = useDailyRules(country.slug);

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroScrollProgress, [0, 1], ['0%', '14%']);

  // Reset active state when switching countries
  useEffect(() => {
    const firstState = country.states[0];
    setSelectedStateId(firstState?.id || '');
    setSelectedStateForForm(firstState?.name || '');
    setStateViewMode('explorer');
    setActiveSection(SECTION_IDS[0]);
    setActiveEntityCategory('All');
  }, [country.slug, country.states]);

  // Smooth scroll-spy for desktop sticky section rail
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [country.slug]);

  const activeState = useMemo(
    () =>
      country.states.find((s) => s.id === selectedStateId) || country.states[0],
    [country.states, selectedStateId]
  );

  const regionalPeers = useMemo(() => {
    return getJurisdictionsForRegion(country.region)
      .filter((j) => j.slug !== country.slug)
      .slice(0, 4);
  }, [country.region, country.slug]);

  const entityCategories = useMemo(() => {
    const ordered: EntityCategory[] = [
      'Company',
      'Partnership & Sole',
      'Foreign & Office',
      'Special & Non-Profit',
    ];
    const present = ordered.filter((cat) =>
      country.entityTypes.some((e) => e.category === cat)
    );
    return ['All' as const, ...present];
  }, [country.entityTypes]);

  const filteredEntityTypes = useMemo(() => {
    if (activeEntityCategory === 'All') return country.entityTypes;
    return country.entityTypes.filter((e) => e.category === activeEntityCategory);
  }, [country.entityTypes, activeEntityCategory]);

  const scrollToId = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEnquireForState = (stateName: string) => {
    setSelectedStateForForm(stateName);
    scrollToId('country-contact');
  };

  const navItems = [
    { id: 'overview-entities', label: 'Overview & Entities' },
    { id: 'states-breakdown', label: `${country.subdivisionLabel} (${country.states.length})` },
    { id: 'incorporation-roadmap', label: 'Incorporation Roadmap' },
    { id: 'compliance-calendar', label: 'Compliance Calendar' },
    { id: 'country-contact', label: 'Documents & Enquiry' },
  ];

  return (
    <div className="relative isolate">
      {/* FULL-PAGE AMBIENT LANDMARK BACKDROP (SUBTLY FRAMES THE ENTIRE COUNTRY VIEW) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <ResilientImage
          key={`bg-${country.slug}`}
          src={country.image}
          alt=""
          fallbackLabel={country.name}
          className="w-full h-full object-cover object-center scale-105 opacity-[0.24] dark:opacity-[0.26] blur-[1.5px]"
        />
        <div className="absolute inset-0 bg-[#F5F7FA]/72 dark:bg-[#0B1D33]/80" />
      </div>

      {/* IMMERSIVE POPULAR LANDMARK HERO WITH FULL PHOTOGRAPHIC CLARITY + PARALLAX */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#0B1D33] text-[#FFFFFF] border-b border-[#C9A45C]/30 min-h-[480px] sm:min-h-[530px] flex flex-col justify-between"
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            key={`hero-${country.slug}`}
            initial={{ scale: 1.07, opacity: 0.72 }}
            animate={{ scale: 1.01, opacity: 1 }}
            transition={{ duration: 0.85, ease: EASE_LUX }}
            style={{ y: heroImgY }}
            className="w-full h-full will-change-transform"
          >
            <ResilientImage
              src={country.image}
              alt={country.imageAlt}
              fallbackLabel={country.name}
              priority
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
          {/* Measured directional Navy scrim: keeps text >= 7:1 legible on left while letting the iconic landmark shine vividly */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1D33]/84 via-[#0B1D33]/48 to-[#0B1D33]/18"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1D33]/80 via-transparent to-[#0B1D33]/40"
          />
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-10 sm:pb-16">
          {/* Top Breadcrumb + 18-Country Instant Switcher */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REPEAT}
            transition={{ duration: 0.34, ease: EASE_LUX }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/18"
          >
            <div className="flex items-center gap-3 text-xs">
              <motion.button
                type="button"
                whileHover={{ x: -3 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_SNAPPY}
                onClick={() => onNavigateHome('global')}
                className="inline-flex items-center gap-1.5 text-[#E5C987] hover:text-[#FFFFFF] font-semibold transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>All {JURISDICTIONS.length} Markets</span>
              </motion.button>
              <span className="text-white/40" aria-hidden="true">/</span>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_SNAPPY}
                onClick={() => onNavigateToRegion(country.region)}
                aria-label={`Back to ${country.region} markets`}
                className="text-[#FFFFFF]/90 hover:text-[#E5C987] hover:underline underline-offset-4 font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] rounded-xs"
              >
                {country.region}
              </motion.button>
              <span className="text-white/40" aria-hidden="true">/</span>
              <span className="font-mono font-semibold text-[#FFFFFF]">{country.isoCode}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <label
                htmlFor="country-switcher"
                className="text-xs font-medium text-[#FFFFFF]/80 whitespace-nowrap"
              >
                Switch Jurisdiction
              </label>
              <select
                id="country-switcher"
                value={country.slug}
                onChange={(e) => onSelectCountry(e.target.value)}
                className="px-3.5 py-2 text-xs font-medium rounded-lg bg-[#0B1D33]/85 backdrop-blur-md text-[#FFFFFF] border border-[#E5C987]/45 hover:border-[#E5C987] focus:outline-none focus:ring-2 focus:ring-[#C9A45C] shadow-sm transition-colors"
              >
                {REGION_SHOWCASES.map((region) => (
                  <optgroup key={region.code} label={`${region.name} (${region.code})`}>
                    {region.countrySlugs.map((slug) => {
                      const j = getJurisdictionBySlug(slug);
                      if (!j) return null;
                      return (
                        <option key={`sw-${region.code}-${j.slug}`} value={j.slug}>
                          {j.flag} {j.name}
                        </option>
                      );
                    })}
                  </optgroup>
                ))}
              </select>
            </div>
          </motion.div>

          {/* Country Identity & Primary Actions */}
          <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.36, delay: 0.04, ease: EASE_LUX }}
                className="text-[13px] sm:text-sm font-semibold tracking-wide text-[#E5C987]"
              >
                <button
                  type="button"
                  onClick={() => onNavigateToRegion(country.region)}
                  className="hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] rounded-xs"
                >
                  {country.region}
                </button>{' '}
                · {country.capitalHub} · {country.currency}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.44, delay: 0.08, ease: EASE_LUX }}
                className="mt-3 font-display text-[clamp(2.45rem,4.8vw,4.1rem)] font-bold tracking-[-0.03em] leading-[1.06] text-[#FFFFFF] drop-shadow-[0_2px_14px_rgba(11,29,51,0.55)] flex flex-wrap items-center gap-3.5"
              >
                <span aria-hidden="true">{country.flag}</span>
                <span>{country.name}</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.4, delay: 0.12, ease: EASE_LUX }}
                className="mt-4 text-base sm:text-[17px] leading-[1.65] text-[#FFFFFF]/92 max-w-2xl drop-shadow-[0_1px_8px_rgba(11,29,51,0.5)]"
              >
                {country.summary}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.36, delay: 0.16, ease: EASE_LUX }}
                className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-mono text-[#E5C987]"
              >
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Popular Landmark: {country.imageCaption}</span>
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REPEAT}
              transition={{ duration: 0.4, delay: 0.14, ease: EASE_LUX }}
              className="lg:col-span-4 flex flex-wrap lg:flex-col items-stretch sm:items-center lg:items-end gap-3"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_SNAPPY}
                onClick={() => scrollToId('country-contact')}
                className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B1D33] bg-gradient-to-r from-[#C9A45C] to-[#E5C987] hover:shadow-[0_10px_28px_rgba(201,164,92,0.38)] rounded-xl transition-all whitespace-nowrap shrink-0"
              >
                <span>Request {country.name} Proposal</span>
                <ArrowRight className="w-4 h-4 text-[#0B1D33]" aria-hidden="true" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_SNAPPY}
                onClick={() => scrollToId('states-breakdown')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FFFFFF] bg-[#0B1D33]/65 backdrop-blur-md border border-white/25 hover:border-[#E5C987] hover:text-[#E5C987] rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4 text-[#E5C987]" aria-hidden="true" />
                <span>
                  Inspect {country.states.length} {country.subdivisionLabel}
                </span>
              </motion.button>
            </motion.div>
          </div>

          {/* 5-Metric Frosted Glass Telemetry Strip (Light Theme White / Dark Theme Secondary Navy) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REPEAT}
            transition={{ duration: 0.42, delay: 0.18, ease: EASE_LUX }}
            className="mt-10 relative rounded-2xl bg-[#FFFFFF]/95 dark:bg-[#102B49]/92 backdrop-blur-xl border border-[#0B1D33]/12 dark:border-white/14 overflow-hidden shadow-xl"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#0B1D33]/10 dark:divide-white/10">
              {[
                { label: 'Governing Registry', value: country.governingAuthority, mono: false, gold: false },
                {
                  label: 'Headline Corporate Tax',
                  value: dailyRules?.headlineCorporateTax || country.headlineCorporateTax,
                  mono: true,
                  gold: true,
                },
                {
                  label: 'Standard Timeline',
                  value: dailyRules?.standardTimeline || country.standardTimeline,
                  mono: true,
                  gold: false,
                },
                { label: 'Foreign Ownership', value: country.foreignOwnership, mono: false, gold: false },
                { label: 'India DTAA / Corridor', value: country.indiaDtaaStatus, mono: false, gold: true },
              ].map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -2 }}
                  viewport={VIEWPORT_REPEAT}
                  transition={{ delay: 0.2 + idx * 0.035, duration: 0.32, ease: EASE_LUX }}
                  className={`p-4 sm:p-5 transition-colors duration-200 hover:bg-[#F5F7FA]/80 dark:hover:bg-[#0B1D33]/55 ${idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
                >
                  <p className="text-xs font-semibold text-[#263445]/70 dark:text-[#FFFFFF]/70">
                    {metric.label}
                  </p>
                  <p
                    className={`mt-1.5 text-[14.5px] sm:text-[15.5px] font-semibold leading-snug ${
                      metric.mono ? 'font-mono tabular-nums' : 'font-display'
                    } ${
                      metric.gold
                        ? 'text-[#9A742B] dark:text-[#E5C987]'
                        : 'text-[#0B1D33] dark:text-[#FFFFFF]'
                    }`}
                  >
                    {metric.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* DESKTOP STICKY SECTION RAIL WITH SLIDING SCROLL-SPY INDICATOR */}
      <div className="hidden lg:block sticky top-16 z-30 bg-[#FFFFFF]/94 dark:bg-[#0B1D33]/94 backdrop-blur-xl border-b border-[#0B1D33]/10 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[54px] flex items-center justify-between gap-6 text-[13.5px] font-medium">
          <div className="flex items-center gap-7 text-[#263445]/75 dark:text-[#FFFFFF]/72 h-full">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToId(item.id)}
                  className={`relative h-full flex items-center transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#0B1D33] dark:text-[#E5C987] font-semibold'
                      : 'hover:text-[#0B1D33] dark:hover:text-[#FFFFFF]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="country-section-underline"
                      transition={SPRING_SNAPPY}
                      className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-gradient-to-r from-[#C9A45C] to-[#E5C987]"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[13px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
            {country.flag} {country.name} Desk
          </span>
        </div>
      </div>

      {/* CA ADVISORY BRIEF + ENTITY VEHICLES */}
      <section
        id="overview-entities"
        className="py-16 sm:py-20 bg-[#F5F7FA]/86 dark:bg-[#102B49]/68 backdrop-blur-[2px] border-b border-[#0B1D33]/10 dark:border-white/10 scroll-mt-28 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <Reveal
              direction="right"
              className="lg:col-span-7 relative rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] text-[#263445] dark:text-[#FFFFFF] border border-[#C9A45C]/40 dark:border-[#C9A45C]/30 shadow-sm p-6 sm:p-8 overflow-hidden flex flex-col justify-between"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent"
              />
              <div>
                <div className="flex items-center gap-2 text-[13px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Chartered Accountant Structuring Note</span>
                </div>
                <h2 className="mt-2.5 font-display text-2xl sm:text-[28px] font-bold tracking-[-0.02em] leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                  Regulatory &amp; Cross-Border Considerations for {country.name}
                </h2>
                <p className="mt-3.5 text-[15px] sm:text-base leading-[1.7] text-[#263445] dark:text-[#FFFFFF]/85">
                  {country.caAdvisoryNote}
                </p>

                {dailyRules && dailyRules.updates.length > 0 && (
                  <div className="mt-5 pt-5 border-t border-[#0B1D33]/10 dark:border-white/12 space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-[14.5px] font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                        Latest Regulatory &amp; Tax Updates ({country.name})
                      </p>
                      <span className="font-mono text-xs font-semibold text-[#9A742B] dark:text-[#E5C987] tabular-nums">
                        {dailyRules.updatedForDate}
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {dailyRules.updates.slice(0, 4).map((upd) => (
                        <li
                          key={`${upd.title}-${upd.effectiveDate}`}
                          className="rounded-xl bg-[#F5F7FA] dark:bg-[#0B1D33]/80 border border-[#0B1D33]/8 dark:border-white/10 px-4 py-3 text-[13.5px] leading-[1.6]"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                              {upd.title}
                            </span>
                            <span className="font-mono text-[11px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
                              {upd.category} · {upd.effectiveDate}
                            </span>
                          </div>
                          <p className="mt-1 text-[#263445]/88 dark:text-[#FFFFFF]/82">
                            {upd.summary}
                          </p>
                        </li>
                      ))}
                    </ul>
                    {dailyRules.sources.length > 0 && (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs pt-1">
                        <span className="font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                          Sources:
                        </span>
                        {dailyRules.sources.slice(0, 4).map((src) => (
                          <a
                            key={src.uri}
                            href={src.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[#9A742B] dark:text-[#E5C987] hover:underline truncate max-w-[220px]"
                          >
                            {src.title}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="mt-6 pt-4 border-t border-[#0B1D33]/10 dark:border-white/12 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#263445]/75 dark:text-[#FFFFFF]/70">
                <span>
                  <strong className="font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">Tax Authority:</strong>{' '}
                  {country.taxAuthority}
                </span>
                <span className="font-mono font-semibold text-[#9A742B] dark:text-[#E5C987]">
                  BSG Advisory Brief
                </span>
              </div>
            </Reveal>

            <Reveal
              direction="left"
              delay={0.08}
              className="lg:col-span-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/10 dark:border-white/12 shadow-sm p-6 sm:p-7 grid grid-cols-1 gap-4"
            >
              <div className="pb-4 border-b border-[#0B1D33]/10 dark:border-white/10">
                <p className="text-[13px] font-medium text-[#9A742B] dark:text-[#E5C987]">
                  Resident Director / Local Representation
                </p>
                <p className="mt-1.5 font-display text-[15.5px] font-semibold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                  {country.residentDirectorRule}
                </p>
              </div>
              <div className="pb-4 border-b border-[#0B1D33]/10 dark:border-white/10">
                <p className="text-[13px] font-medium text-[#9A742B] dark:text-[#E5C987]">
                  Minimum Governance Requirement
                </p>
                <p className="mt-1.5 font-display text-[15.5px] font-semibold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                  {country.minDirectors}
                </p>
              </div>
              <div>
                <p className="text-[13px] font-medium text-[#9A742B] dark:text-[#E5C987]">
                  Statutory Audit Threshold
                </p>
                <p className="mt-1.5 font-display text-[15.5px] font-semibold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                  {country.auditThreshold}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Staggered Entity Structures Grid */}
          <div>
            <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="text-[13px] font-semibold tracking-wide text-[#9A742B] dark:text-[#E5C987]">
                  Complete Legal Entity Vehicles
                </p>
                <h2 className="mt-1.5 font-display text-3xl sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1D33] dark:text-[#FFFFFF]">
                  All Incorporation Structures in {country.name}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[13px] font-medium text-[#263445]/75 dark:text-[#FFFFFF]/70 tabular-nums">
                  Showing {filteredEntityTypes.length} of {country.entityTypes.length} Available Structures
                </span>
              </div>
            </Reveal>

            {entityCategories.length > 2 && (
              <div
                role="tablist"
                aria-label={`Filter ${country.name} incorporation structures by category`}
                className="mt-6 inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/12 dark:border-white/12 shadow-xs"
              >
                {entityCategories.map((cat) => {
                  const isActive = activeEntityCategory === cat;
                  const count =
                    cat === 'All'
                      ? country.entityTypes.length
                      : country.entityTypes.filter((e) => e.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveEntityCategory(cat)}
                      className={`relative px-4 py-2 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                        isActive
                          ? 'text-[#FFFFFF] dark:text-[#0B1D33] font-semibold'
                          : 'text-[#263445]/85 dark:text-[#FFFFFF]/78 hover:text-[#0B1D33] dark:hover:text-[#FFFFFF]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={`entity-cat-pill-${country.slug}`}
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-lg bg-[#0B1D33] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987]"
                        />
                      )}
                      <span className="relative z-10">
                        {cat === 'All' ? `All Structures (${count})` : `${cat} (${count})`}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={`${country.slug}-${activeEntityCategory}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE_LUX }}
                className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-6"
              >
                {filteredEntityTypes.map((entity) => (
                  <motion.article
                    key={entity.name}
                    whileHover={{ y: -4 }}
                    transition={SPRING_SMOOTH}
                    className="group relative h-full rounded-2xl bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/12 dark:border-white/14 hover:border-[#C9A45C]/75 hover:shadow-lg p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors overflow-hidden"
                  >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div className="space-y-5">
                    {/* Header: Category, Entity Name, Code & Timeline */}
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        {entity.category ? (
                          <p className="text-xs font-semibold tracking-wide text-[#9A742B] dark:text-[#E5C987]">
                            {entity.category}
                          </p>
                        ) : (
                          <span />
                        )}
                        <span className="font-mono text-xs font-semibold text-[#0B1D33] dark:text-[#E5C987] tracking-tight">
                          {entity.shortCode}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-[22px] font-bold tracking-[-0.015em] text-[#0B1D33] dark:text-[#FFFFFF] leading-snug">
                        {entity.name}
                      </h3>

                      {entity.timeline && (
                        <p className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] text-[#263445]/85 dark:text-[#FFFFFF]/80 tabular-nums">
                          <Clock
                            className="w-4 h-4 text-[#9A742B] dark:text-[#E5C987] shrink-0"
                            aria-hidden="true"
                          />
                          <span>Typical Timeline:</span>
                          <span className="font-mono font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                            {entity.timeline}
                          </span>
                        </p>
                      )}
                    </div>

                    {/* 4-Cell Key Statutory Specifications */}
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 rounded-xl bg-[#F5F7FA]/90 dark:bg-[#102B49]/70 border border-[#0B1D33]/8 dark:border-white/10 p-4 sm:p-5">
                      <div>
                        <dt className="text-xs font-medium text-[#263445]/70 dark:text-[#FFFFFF]/65">
                          Members / Shareholders
                        </dt>
                        <dd className="mt-1 text-[14.5px] font-semibold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                          {entity.minShareholders}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-[#263445]/70 dark:text-[#FFFFFF]/65">
                          Directors / Management
                        </dt>
                        <dd className="mt-1 text-[14.5px] font-semibold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                          {entity.minDirectors}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-[#263445]/70 dark:text-[#FFFFFF]/65">
                          Minimum Capital
                        </dt>
                        <dd className="mt-1 font-mono text-[14px] font-semibold leading-snug text-[#0B1D33] dark:text-[#FFFFFF] tabular-nums">
                          {entity.minCapital}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-[#263445]/70 dark:text-[#FFFFFF]/65">
                          Liability
                        </dt>
                        <dd className="mt-1 text-[14.5px] font-semibold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                          {entity.liability}
                        </dd>
                      </div>
                    </dl>

                    {/* Hairline-Divided 2-Column Incorporation Overview: Step Headings & Required Documents */}
                    {(entity.stepHeadings?.length || entity.requiredDocs?.length) && (
                      <div className="pt-4 border-t border-[#0B1D33]/10 dark:border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {entity.stepHeadings && entity.stepHeadings.length > 0 && (
                          <div>
                            <p className="font-display text-[14px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
                              Incorporation Steps (Overview)
                            </p>
                            <ol className="mt-3 space-y-2.5">
                              {entity.stepHeadings.map((step, stepIdx) => (
                                <li
                                  key={step}
                                  className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#263445] dark:text-[#FFFFFF]/88"
                                >
                                  <span className="w-5 h-5 rounded-md bg-[#0B1D33]/6 dark:bg-[#C9A45C]/15 font-mono text-[11px] font-semibold text-[#9A742B] dark:text-[#E5C987] tabular-nums grid place-items-center shrink-0 mt-0.5">
                                    {String(stepIdx + 1).padStart(2, '0')}
                                  </span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        )}

                        {entity.requiredDocs && entity.requiredDocs.length > 0 && (
                          <div className="md:border-l md:border-[#0B1D33]/10 md:dark:border-white/10 md:pl-6">
                            <p className="font-display text-[14px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
                              Documents Required
                            </p>
                            <ul className="mt-3 space-y-2.5">
                              {entity.requiredDocs.map((doc) => (
                                <li
                                  key={doc}
                                  className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#263445]/90 dark:text-[#FFFFFF]/85"
                                >
                                  <Check
                                    className="w-4 h-4 text-[#9A742B] dark:text-[#E5C987] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{doc}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    <p className="text-[14px] leading-[1.65] text-[#263445]/85 dark:text-[#FFFFFF]/80">
                      {entity.keyNotes}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#0B1D33]/10 dark:border-white/10 text-[14px] leading-relaxed">
                    <span className="text-[#9A742B] dark:text-[#E5C987] font-semibold">
                      Best suited for:{' '}
                    </span>
                    <span className="text-[#0B1D33] dark:text-[#FFFFFF]/90 font-medium">
                      {entity.bestFor}
                    </span>
                  </div>
                </motion.article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* INTERACTIVE STATE / PROVINCE / CANTON / FREE ZONE WORKBENCH */}
      <section
        id="states-breakdown"
        className="py-16 sm:py-20 bg-[#FFFFFF]/90 dark:bg-[#0B1D33]/86 backdrop-blur-[2px] border-b border-[#0B1D33]/10 dark:border-white/10 scroll-mt-28 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold tracking-wide text-[#9A742B] dark:text-[#E5C987]">
                Sub-National Regulatory Intelligence
              </p>
              <h2 className="mt-1.5 font-display text-3xl sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1D33] dark:text-[#FFFFFF]">
                {country.subdivisionLabel} in {country.name}
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-base leading-[1.65] text-[#263445]/85 dark:text-[#FFFFFF]/80">
                Compare local tax rates, statutory filing fees, processing windows, and annual reporting duties across key commercial hubs.
              </p>
            </div>

            <div
              role="group"
              aria-label="State view layout"
              className="inline-flex items-center p-1.5 rounded-xl bg-[#F5F7FA] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/12 self-start md:self-auto"
            >
              {(
                [
                  { id: 'explorer', label: 'Interactive Workbench', Icon: Layers },
                  { id: 'compare', label: `Compare All (${country.states.length})`, Icon: Table2 },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = stateViewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setStateViewMode(id)}
                    className={`relative inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap ${
                      active
                        ? 'text-[#FFFFFF] dark:text-[#0B1D33] font-semibold'
                        : 'text-[#263445]/85 dark:text-[#FFFFFF]/78 hover:text-[#0B1D33] dark:hover:text-[#FFFFFF]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="state-view-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-lg bg-[#0B1D33] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987]"
                      />
                    )}
                    <Icon className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            {stateViewMode === 'compare' ? (
              <motion.div
                key="compare-table"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: EASE_LUX }}
                className="mt-8 relative rounded-2xl border border-[#0B1D33]/12 dark:border-white/12 bg-[#FFFFFF] dark:bg-[#102B49]/85 shadow-sm overflow-hidden"
              >
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[820px]">
                    <thead>
                      <tr className="border-b border-[#C9A45C]/35 bg-[#0B1D33] text-[13px] font-semibold text-[#FFFFFF]">
                        <th className="py-4 px-5">{country.subdivisionLabel}</th>
                        <th className="py-4 px-5">Local Tax Rate</th>
                        <th className="py-4 px-5">Govt Filing Fee</th>
                        <th className="py-4 px-5">Processing</th>
                        <th className="py-4 px-5">Annual Obligation</th>
                        <th className="py-4 px-5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0B1D33]/10 dark:divide-white/10 text-[14px]">
                      {country.states.map((st, idx) => (
                        <motion.tr
                          key={st.id}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.04, duration: 0.25, ease: EASE_LUX }}
                          className={`${
                            idx % 2 === 0
                              ? 'bg-[#FFFFFF] dark:bg-[#102B49]/75'
                              : 'bg-[#F5F7FA]/75 dark:bg-[#0B1D33]/50'
                          } hover:bg-[#F5F7FA] dark:hover:bg-[#0B1D33]/75 transition-colors`}
                        >
                          <td className="py-4 px-5">
                            <p className="font-display font-semibold text-[15px] text-[#0B1D33] dark:text-[#FFFFFF]">
                              {st.name}
                            </p>
                            <p className="text-xs text-[#263445]/70 dark:text-[#FFFFFF]/65 mt-0.5">
                              Hub: {st.hubCity}
                            </p>
                          </td>
                          <td className="py-4 px-5 font-mono text-[13.5px] font-semibold text-[#9A742B] dark:text-[#E5C987] tabular-nums">
                            {st.stateTax}
                          </td>
                          <td className="py-4 px-5 font-mono text-[13.5px] text-[#0B1D33] dark:text-[#FFFFFF] tabular-nums">
                            {st.filingFee}
                          </td>
                          <td className="py-4 px-5 font-mono text-[13.5px] text-[#0B1D33] dark:text-[#FFFFFF] tabular-nums whitespace-nowrap">
                            {st.processingTime}
                          </td>
                          <td className="py-4 px-5 text-[14px] leading-relaxed text-[#263445]/85 dark:text-[#FFFFFF]/80 max-w-[260px]">
                            {st.annualObligation}
                          </td>
                          <td className="py-4 px-5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => handleEnquireForState(st.name)}
                              className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#9A742B] dark:text-[#E5C987] hover:text-[#0B1D33] dark:hover:text-[#FFFFFF] transition-colors"
                            >
                              <span>Select</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="workbench-split"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: EASE_LUX }}
                className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                {/* Left Master Rail with Sliding Active Background */}
                <div
                  role="tablist"
                  aria-label={`Select ${country.subdivisionLabel} in ${country.name}`}
                  className="lg:col-span-4 space-y-2.5"
                >
                  {country.states.map((st) => {
                    const isActive = activeState?.id === st.id;
                    return (
                      <motion.button
                        key={st.id}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        whileHover={{ x: isActive ? 0 : 4 }}
                        whileTap={{ scale: 0.985 }}
                        transition={SPRING_SNAPPY}
                        onClick={() => setSelectedStateId(st.id)}
                        className={`relative w-full text-left p-4 rounded-xl border transition-colors duration-200 flex items-center justify-between gap-3 overflow-hidden ${
                          isActive
                            ? 'border-[#C9A45C] text-[#FFFFFF] shadow-md'
                            : 'bg-[#F5F7FA] dark:bg-[#102B49]/70 border-[#0B1D33]/10 dark:border-white/10 text-[#0B1D33] dark:text-[#FFFFFF] hover:border-[#C9A45C]/60'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="active-state-rail"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 bg-[#0B1D33] dark:bg-[#102B49]"
                          />
                        )}
                        <div className="relative z-10 min-w-0">
                          <p className="font-display text-[15.5px] font-semibold truncate">
                            {st.name}
                          </p>
                          <p
                            className={`text-[13px] mt-0.5 truncate ${
                              isActive
                                ? 'text-[#E5C987]'
                                : 'text-[#263445]/70 dark:text-[#FFFFFF]/65'
                            }`}
                          >
                            {st.hubCity} · {st.processingTime}
                          </p>
                        </div>
                        <ArrowRight
                          className={`relative z-10 w-4 h-4 shrink-0 transition-transform duration-200 ${
                            isActive
                              ? 'text-[#E5C987] translate-x-0.5'
                              : 'text-[#9A742B] dark:text-[#E5C987]'
                          }`}
                          aria-hidden="true"
                        />
                      </motion.button>
                    );
                  })}
                </div>

                {/* Right Spatial Detail Workbench */}
                <div className="lg:col-span-8">
                  <AnimatePresence mode="wait">
                    {activeState && (
                      <motion.div
                        key={activeState.id}
                        initial={{ opacity: 0, y: 12, scale: 0.99 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.99 }}
                        transition={{ duration: 0.25, ease: EASE_LUX }}
                        className="relative rounded-2xl bg-[#F5F7FA] dark:bg-[#102B49]/85 border border-[#0B1D33]/12 dark:border-[#C9A45C]/30 shadow-sm p-6 sm:p-8 overflow-hidden"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent"
                        />

                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#0B1D33]/10 dark:border-white/12">
                          <div>
                            <p className="font-mono text-[13px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
                              {country.name} · Commercial Hub: {activeState.hubCity}
                            </p>
                            <h3 className="mt-1.5 font-display text-2xl sm:text-[32px] font-bold tracking-[-0.02em] text-[#0B1D33] dark:text-[#FFFFFF]">
                              {activeState.name}
                            </h3>
                          </div>

                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.03, y: -1 }}
                            whileTap={{ scale: 0.96 }}
                            transition={SPRING_SNAPPY}
                            onClick={() => handleEnquireForState(activeState.name)}
                            className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-[#FFFFFF] bg-[#0B1D33] hover:bg-[#102B49] dark:text-[#0B1D33] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987] rounded-lg transition-all whitespace-nowrap shrink-0"
                          >
                            <span>Configure Proposal for {activeState.name}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#E5C987] dark:text-[#0B1D33]" aria-hidden="true" />
                          </motion.button>
                        </div>

                        {/* 3 Tabular Key Benchmarks */}
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {[
                            { label: 'State / Zone Tax Regime', value: activeState.stateTax, gold: true },
                            { label: 'Indicative Filing Fee', value: activeState.filingFee, gold: false },
                            { label: 'Processing Time', value: activeState.processingTime, gold: false },
                          ].map((b, idx) => (
                            <motion.div
                              key={b.label}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.05 + idx * 0.05, duration: 0.25, ease: EASE_LUX }}
                              className="rounded-xl bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/10 dark:border-white/10 p-4 sm:p-5"
                            >
                              <p className="text-xs font-medium text-[#263445]/70 dark:text-[#FFFFFF]/65">
                                {b.label}
                              </p>
                              <p
                                className={`mt-1.5 font-mono text-[15px] sm:text-base font-semibold tabular-nums leading-snug ${
                                  b.gold
                                    ? 'text-[#9A742B] dark:text-[#E5C987]'
                                    : 'text-[#0B1D33] dark:text-[#FFFFFF]'
                                }`}
                              >
                                {b.value}
                              </p>
                            </motion.div>
                          ))}
                        </div>

                        <div className="mt-6 space-y-4">
                          <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/10 dark:border-white/10 p-5">
                            <p className="font-display text-[14px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
                              Regulatory Highlight
                            </p>
                            <p className="mt-2 text-[15px] leading-[1.65] text-[#263445] dark:text-[#FFFFFF]/88">
                              {activeState.regulatoryHighlight}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/10 dark:border-white/10 p-5">
                              <p className="font-display text-[14px] font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                                Annual Filing Obligation
                              </p>
                              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#263445]/85 dark:text-[#FFFFFF]/80">
                                {activeState.annualObligation}
                              </p>
                            </div>
                            <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/10 dark:border-white/10 p-5">
                              <p className="font-display text-[14px] font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                                Ideal Operating Profile
                              </p>
                              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#263445]/85 dark:text-[#FFFFFF]/80">
                                {activeState.idealFor}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* INTERACTIVE STEP-BY-STEP VISUAL INCORPORATION ROADMAP */}
      <IncorporationRoadmap
        country={country}
        onJumpToSection={scrollToId}
      />

      {/* ONGOING STATUTORY COMPLIANCE CALENDAR */}
      <section
        id="compliance-calendar"
        className="py-16 sm:py-20 bg-[#FFFFFF]/90 dark:bg-[#0B1D33]/86 backdrop-blur-[2px] border-b border-[#0B1D33]/10 dark:border-white/10 scroll-mt-28 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold tracking-wide text-[#9A742B] dark:text-[#E5C987]">
                Post-Incorporation Tax &amp; Statutory Governance
              </p>
              <h2 className="mt-1.5 font-display text-3xl sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1D33] dark:text-[#FFFFFF]">
                {country.name} Tax &amp; Statutory Compliance Calendar
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-base leading-[1.65] text-[#263445]/85 dark:text-[#FFFFFF]/80">
                Essential corporate income tax, indirect tax (VAT/GST), withholding &amp; payroll, statutory audit, and annual registry obligations with official due dates.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-[13px] font-semibold text-[#9A742B] dark:text-[#E5C987] tabular-nums">
              <CalendarClock className="w-4 h-4" aria-hidden="true" />
              <span>{country.complianceItems.length} Tax &amp; Statutory Filings Mapped</span>
            </div>
          </Reveal>

          <GoldDividerLine className="mt-5 max-w-[160px]" />

          <Reveal once delay={0.06} className="mt-8 relative rounded-2xl border border-[#0B1D33]/12 dark:border-white/14 bg-[#FFFFFF] dark:bg-[#102B49]/85 shadow-sm overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A45C]/80 to-transparent"
            />
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[880px]">
                <thead>
                  <tr className="border-b border-[#C9A45C]/35 bg-[#0B1D33] text-[13px] font-semibold text-[#FFFFFF]">
                    <th className="py-4 px-5">Compliance Obligation</th>
                    <th className="py-4 px-5">Authority</th>
                    <th className="py-4 px-5">Frequency</th>
                    <th className="py-4 px-5">Statutory Deadline</th>
                    <th className="py-4 px-5">Applicability &amp; Penalty Risk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0B1D33]/10 dark:divide-white/10 text-[14px]">
                  {country.complianceItems.map((item, idx) => (
                    <tr
                      key={item.obligation}
                      className={`${
                        idx % 2 === 0
                          ? 'bg-[#FFFFFF] dark:bg-[#102B49]/75'
                          : 'bg-[#F5F7FA]/75 dark:bg-[#0B1D33]/50'
                      } hover:bg-[#F5F7FA] dark:hover:bg-[#0B1D33]/75 transition-colors`}
                    >
                      <td className="py-4.5 px-5 align-top font-display font-semibold text-[15px] leading-snug text-[#0B1D33] dark:text-[#FFFFFF] max-w-[240px]">
                        {item.obligation}
                      </td>
                      <td className="py-4.5 px-5 align-top text-[14px] leading-relaxed text-[#263445]/85 dark:text-[#FFFFFF]/80 max-w-[200px]">
                        {item.authority}
                      </td>
                      <td className="py-4.5 px-5 align-top font-mono text-[13px] font-semibold text-[#9A742B] dark:text-[#E5C987] whitespace-nowrap">
                        {item.frequency}
                      </td>
                      <td className="py-4.5 px-5 align-top font-mono text-[13px] font-semibold leading-relaxed text-[#0B1D33] dark:text-[#FFFFFF] tabular-nums max-w-[215px]">
                        {item.statutoryDeadline}
                      </td>
                      <td className="py-4.5 px-5 align-top text-[14px] leading-relaxed text-[#263445]/85 dark:text-[#FFFFFF]/80 max-w-[300px]">
                        <p>{item.applicability}</p>
                        <p className="mt-1.5 text-[13.5px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
                          {item.penaltyNote}
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DOCUMENTS CHECKLIST + LOCALIZED ENQUIRY FORM */}
      <section
        id="country-contact"
        className="py-16 sm:py-20 bg-[#F5F7FA]/86 dark:bg-[#102B49]/68 backdrop-blur-[2px] border-b border-[#0B1D33]/10 dark:border-white/10 scroll-mt-28 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal
              direction="right"
              className="group lg:col-span-5 relative rounded-2xl bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/12 dark:border-[#C9A45C]/30 text-[#263445] dark:text-[#FFFFFF] overflow-hidden shadow-md"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent"
              />

              <div className="relative h-36 w-full overflow-hidden">
                <ResilientImage
                  src={country.image}
                  alt={country.imageAlt}
                  fallbackLabel={country.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1D33]/92 via-[#0B1D33]/50 to-transparent"
                />
                <div className="absolute bottom-3.5 left-6 right-6 flex items-center justify-between gap-2">
                  <span className="font-display text-xl font-bold text-[#FFFFFF]">
                    {country.flag} {country.name} KYC Checklist
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#E5C987]">
                    {country.isoCode} Desk
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-5">
                <p className="text-[14.5px] text-[#263445]/85 dark:text-[#FFFFFF]/80 leading-[1.65]">
                  Typical documentation reviewed by our Chartered Accountants before filing with {country.governingAuthority}:
                </p>

                <StaggerContainer className="space-y-3" staggerDelay={0.04}>
                  {country.requiredDocuments.map((doc) => (
                    <StaggerItem key={doc} yOffset={10}>
                      <motion.div
                        whileHover={{ x: 3 }}
                        transition={SPRING_SNAPPY}
                        className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[#263445] dark:text-[#FFFFFF]/90"
                      >
                        <Check
                          className="w-4 h-4 text-[#9A742B] dark:text-[#E5C987] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{doc}</span>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>

                <div className="pt-5 border-t border-[#0B1D33]/10 dark:border-white/12 flex items-start gap-3 text-[13.5px] text-[#263445]/80 dark:text-[#FFFFFF]/75">
                  <Scale className="w-4 h-4 text-[#9A742B] dark:text-[#E5C987] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-[1.6]">
                    Delivered by our Chartered Accountants alongside vetted local company secretaries and tax specialists in {country.name} for direct entity incorporation and ongoing statutory compliance.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal once direction="left" delay={0.08} className="lg:col-span-7">
              <ContactForm
                defaultCountrySlug={country.slug}
                defaultStateName={selectedStateForForm}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* NEIGHBORING REGIONAL MARKETS */}
      {regionalPeers.length > 0 && (
        <section className="py-14 sm:py-16 bg-[#FFFFFF]/90 dark:bg-[#0B1D33]/86 backdrop-blur-[2px] transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[13px] font-semibold tracking-wide text-[#9A742B] dark:text-[#E5C987]">
                  Continue Exploring {country.region}
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#0B1D33] dark:text-[#FFFFFF]">
                  Related Regional Jurisdictions
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-4 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => onNavigateToRegion(country.region)}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0B1D33] dark:text-[#FFFFFF] hover:text-[#9A742B] dark:hover:text-[#E5C987] transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#9A742B] dark:text-[#E5C987]" aria-hidden="true" />
                  <span>All {country.region} Countries</span>
                </button>
                <span aria-hidden="true" className="text-[#0B1D33]/25 dark:text-white/25">·</span>
                <button
                  type="button"
                  onClick={() => onNavigateHome('global')}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#9A742B] dark:text-[#E5C987] hover:text-[#0B1D33] dark:hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
                >
                  <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View All {JURISDICTIONS.length} Markets</span>
                </button>
              </div>
            </Reveal>

            <StaggerContainer
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              staggerDelay={0.05}
            >
              {regionalPeers.map((peer) => (
                <StaggerItem key={peer.slug} yOffset={14}>
                  <motion.button
                    type="button"
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_SMOOTH}
                    onClick={() => onSelectCountry(peer.slug)}
                    className="group relative w-full text-left rounded-2xl bg-[#F5F7FA] dark:bg-[#102B49]/85 border border-[#0B1D33]/10 dark:border-white/12 hover:border-[#C9A45C]/70 hover:shadow-lg overflow-hidden transition-colors"
                  >
                    <div className="relative h-24 w-full overflow-hidden">
                      <ResilientImage
                        src={peer.image}
                        alt={peer.imageAlt}
                        fallbackLabel={peer.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0B1D33]/85 via-[#0B1D33]/30 to-transparent"
                      />
                      <span className="absolute bottom-2.5 left-3.5 text-lg leading-none" aria-hidden="true">
                        {peer.flag}
                      </span>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display text-[15.5px] font-semibold text-[#0B1D33] dark:text-[#FFFFFF] group-hover:text-[#9A742B] dark:group-hover:text-[#E5C987] truncate transition-colors">
                          {peer.name}
                        </p>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#9A742B] dark:text-[#E5C987] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 font-mono text-xs text-[#263445]/70 dark:text-[#FFFFFF]/65 truncate tabular-nums">
                        {peer.states.length} {peer.subdivisionLabel.split(' ')[0]} ·{' '}
                        {peer.standardTimeline.split('(')[0].trim()}
                      </p>
                    </div>
                  </motion.button>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}
    </div>
  );
}
