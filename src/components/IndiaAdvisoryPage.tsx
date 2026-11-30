import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  ChevronDown,
  ClipboardCheck,
  FileSpreadsheet,
  Globe2,
  HelpCircle,
  Landmark,
  LogOut,
  MapPin,
  Scale,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  JURISDICTIONS,
  REGION_SHOWCASES,
  getJurisdictionBySlug,
  type Jurisdiction,
  type RegionName,
} from '../data/jurisdictions';
import {
  ACCOUNTING_AUDIT_ITEMS,
  AUDIENCE_MATRIX_ROWS,
  CORPORATE_COMPLIANCE_ROWS,
  EXIT_ROUTES,
  FEMA_FOREIGN_ITEMS,
  FEMA_RESIDENT_ITEMS,
  FOREIGN_FAQS,
  HOW_WE_HELP_FOREIGN,
  HOW_WE_HELP_RESIDENT,
  HOW_WE_HELP_RETAINER,
  INCORPORATION_STRUCTURES,
  INDIA_INVESTMENT_CLIMATE,
  INDIA_REGULATORS,
  INDIA_SNAPSHOT_FACTS,
  INDIVIDUAL_TAX_BLOCKS,
  INDIVIDUAL_TAX_SLABS,
  POST_INCORPORATION_ITEMS,
  RESIDENT_FAQS,
  TAX_COMPLIANCE_ROWS,
  type AudienceTag,
} from '../data/indiaAdvisoryData';
import { ResilientImage } from './ResilientImage';
import { ContactForm } from './ContactForm';
import { useDailyRules } from '../hooks/useDailyRules';
import {
  EASE_LUX,
  GoldDividerLine,
  Reveal,
  SPRING_SNAPPY,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
  VIEWPORT_REPEAT,
} from './MotionPrimitives';

interface IndiaAdvisoryPageProps {
  country: Jurisdiction;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateToRegion: (region: RegionName) => void;
  onSelectCountry: (slug: string) => void;
}

type AudienceFilter = 'All' | 'Resident' | 'Foreign';

type IndiaTopicId =
  | 'india-snapshot'
  | 'audience-matrix'
  | 'incorporation-overview'
  | 'tax-compliances'
  | 'corporate-compliances'
  | 'cross-border-fema'
  | 'accounting-audit'
  | 'winding-up-exit'
  | 'india-faqs'
  | 'how-we-help';

interface IndiaTopicCardMeta {
  id: IndiaTopicId;
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  audience: AudienceTag;
  Icon: typeof Landmark;
  highlights: string[];
}

function matchesAudience(itemAudience: AudienceTag, filter: AudienceFilter): boolean {
  if (filter === 'All') return true;
  return itemAudience === 'Both' || itemAudience === filter;
}

function AudienceTextTag({ audience }: { audience: AudienceTag }) {
  const toneClass =
    audience === 'Foreign'
      ? 'text-[#9A742B] dark:text-[#E5C987]'
      : audience === 'Resident'
        ? 'text-[#0B1D33] dark:text-[#FFFFFF]'
        : 'text-[#263445]/80 dark:text-[#FFFFFF]/75';

  return (
    <span className={`font-mono text-xs font-semibold tracking-tight whitespace-nowrap ${toneClass}`}>
      {audience}
    </span>
  );
}

export function IndiaAdvisoryPage({
  country,
  onNavigateHome,
  onNavigateToRegion,
  onSelectCountry,
}: IndiaAdvisoryPageProps) {
  const [audienceFilter, setAudienceFilter] = useState<AudienceFilter>('All');
  const [activeTopicId, setActiveTopicId] = useState<IndiaTopicId | null>(null);
  const [topicDirection, setTopicDirection] = useState<1 | -1>(1);
  const [activeStructureId, setActiveStructureId] = useState<string>(
    INCORPORATION_STRUCTURES[0].id
  );
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({
    'res-1': true,
    'for-1': true,
  });

  const { rules: dailyRules } = useDailyRules('india');
  const heroRef = useRef<HTMLElement | null>(null);
  const modalBodyRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroScrollProgress, [0, 1], ['0%', '14%']);

  const visibleStructures = useMemo(
    () =>
      INCORPORATION_STRUCTURES.filter((item) =>
        matchesAudience(item.audience, audienceFilter)
      ),
    [audienceFilter]
  );

  useEffect(() => {
    if (
      visibleStructures.length > 0 &&
      !visibleStructures.some((s) => s.id === activeStructureId)
    ) {
      setActiveStructureId(visibleStructures[0].id);
    }
  }, [visibleStructures, activeStructureId]);

  const activeStructure = useMemo(
    () =>
      visibleStructures.find((s) => s.id === activeStructureId) ||
      visibleStructures[0] ||
      INCORPORATION_STRUCTURES[0],
    [visibleStructures, activeStructureId]
  );

  const filteredMatrixRows = useMemo(
    () =>
      AUDIENCE_MATRIX_ROWS.filter((row) =>
        matchesAudience(row.audience, audienceFilter)
      ),
    [audienceFilter]
  );

  const filteredTaxRows = useMemo(
    () =>
      TAX_COMPLIANCE_ROWS.filter((row) =>
        matchesAudience(row.applicableTo, audienceFilter)
      ),
    [audienceFilter]
  );

  const filteredIndividualBlocks = useMemo(
    () =>
      INDIVIDUAL_TAX_BLOCKS.filter((block) =>
        matchesAudience(block.audience, audienceFilter)
      ),
    [audienceFilter]
  );

  const filteredCorporateRows = useMemo(
    () =>
      CORPORATE_COMPLIANCE_ROWS.filter((row) =>
        matchesAudience(row.applicableTo, audienceFilter)
      ),
    [audienceFilter]
  );

  const filteredExitRoutes = useMemo(
    () =>
      EXIT_ROUTES.filter((route) =>
        matchesAudience(route.audience, audienceFilter)
      ),
    [audienceFilter]
  );

  const showResidentContent = audienceFilter === 'All' || audienceFilter === 'Resident';
  const showForeignContent = audienceFilter === 'All' || audienceFilter === 'Foreign';

  const topicCards: IndiaTopicCardMeta[] = useMemo(
    () => [
      {
        id: 'india-snapshot',
        number: '01',
        shortTitle: 'Snapshot',
        title: 'India Snapshot & Regulators',
        subtitle:
          'Core macroeconomic indicators, investment climate, and primary Indian regulatory authorities.',
        audience: 'Both',
        Icon: Landmark,
        highlights: [
          `${INDIA_SNAPSHOT_FACTS.length} core statutory & economic benchmarks`,
          `${INDIA_REGULATORS.length} primary regulators (MCA, RBI, CBDT, CBIC, SEBI, DPIIT)`,
        ],
      },
      {
        id: 'audience-matrix',
        number: '02',
        shortTitle: 'Structures',
        title: 'Who Can Incorporate What',
        subtitle:
          'Side-by-side matrix comparing liability, members, resident director rules, capital, and FDI routes.',
        audience: 'Both',
        Icon: Building2,
        highlights: [
          `${filteredMatrixRows.length} Indian legal structures compared`,
          'Resident Indian, Foreign Individual/Entity & NRI / OCI eligibility',
        ],
      },
      {
        id: 'incorporation-overview',
        number: '03',
        shortTitle: 'Incorporation',
        title: 'Incorporation Overview & Setup',
        subtitle:
          'Part A (Residents) & Part B (Foreign / NRI / OCI) documents, step headings, fees, and timelines.',
        audience: 'Both',
        Icon: ClipboardCheck,
        highlights: [
          `${visibleStructures.length} interactive structure setup guides`,
          `${POST_INCORPORATION_ITEMS.length} mandatory post-incorporation filings (INC-20A, PAN/TAN, GST)`,
        ],
      },
      {
        id: 'tax-compliances',
        number: '04',
        shortTitle: 'Taxation',
        title: 'Ongoing Tax & Individual Slabs',
        subtitle:
          'Income-tax Act, 2025 (effective 01-Apr-2026), GST, TDS, payroll, and New vs Old tax slabs.',
        audience: 'Both',
        Icon: Calculator,
        highlights: [
          `${filteredTaxRows.length} corporate, GST & withholding compliance duties`,
          'Unified Tax Year (01-Apr to 31-Mar) & Resident / NRI tax slabs',
        ],
      },
      {
        id: 'corporate-compliances',
        number: '05',
        shortTitle: 'Corporate',
        title: 'Corporate & ROC Compliances',
        subtitle:
          'Companies Act, 2013 and LLP Act, 2008 annual filings, board meetings, KYC, and statutory penalties.',
        audience: 'Both',
        Icon: Scale,
        highlights: [
          `${filteredCorporateRows.length} recurring MCA / ROC governance filings`,
          'AOC-4, MGT-7, Form 8/11, DIR-3 KYC, MSME-1 & BEN-2 triggers',
        ],
      },
      {
        id: 'cross-border-fema',
        number: '06',
        shortTitle: 'FEMA & RBI',
        title: 'Cross-Border & FEMA Compliance',
        subtitle:
          'Outbound LRS & ODI rules for Indian residents and inbound FDI, FC-GPR & FLA filings for foreign investors.',
        audience: 'Both',
        Icon: Globe2,
        highlights: [
          `${(showResidentContent ? FEMA_RESIDENT_ITEMS.length : 0) + (showForeignContent ? FEMA_FOREIGN_ITEMS.length : 0)} FEMA & RBI regulatory modules`,
          'Covers LRS, ODI, FDI pricing guidelines, FC-GPR, FC-TRS & FLA',
        ],
      },
      {
        id: 'accounting-audit',
        number: '07',
        shortTitle: 'Audit',
        title: 'Accounting & Audit Framework',
        subtitle:
          'Ind AS / AS standards, mandatory statutory audit, tax audit thresholds, CARO 2020, and ICFR.',
        audience: 'Both',
        Icon: FileSpreadsheet,
        highlights: [
          `${ACCOUNTING_AUDIT_ITEMS.length} statutory accounting & audit benchmarks`,
          'Audit trail (Edit Log), CARO 2020 & Transfer Pricing (Form 3CEB)',
        ],
      },
      {
        id: 'winding-up-exit',
        number: '08',
        shortTitle: 'Exit',
        title: 'Winding Up & Exit Pathways',
        subtitle:
          'Fast-track strike-off (STK-2), IBC voluntary liquidation, LLP closure, and LO/BO/PO exit steps.',
        audience: 'Both',
        Icon: LogOut,
        highlights: [
          `${filteredExitRoutes.length} statutory closure & repatriation pathways`,
          'Clear step headings, RBI clearances & indicative exit timelines',
        ],
      },
      {
        id: 'india-faqs',
        number: '09',
        shortTitle: 'FAQs',
        title: 'Frequently Asked Questions',
        subtitle:
          'Practical Chartered Accountant answers for Indian founders, NRIs, OCIs, and foreign subsidiaries.',
        audience: 'Both',
        Icon: HelpCircle,
        highlights: [
          `${(showResidentContent ? RESIDENT_FAQS.length : 0) + (showForeignContent ? FOREIGN_FAQS.length : 0)} cited resident & cross-border Q&As`,
          'Covers director residency, FEMA repatriation, DTAA & GST triggers',
        ],
      },
      {
        id: 'how-we-help',
        number: '10',
        shortTitle: 'Advisory',
        title: 'How BSG India CA Desk Helps',
        subtitle:
          'Turnkey incorporation, cross-border FEMA structuring, and annual compliance retainer packages.',
        audience: 'Both',
        Icon: Briefcase,
        highlights: [
          'Dedicated Resident, Foreign Subsidiary & Retainer desks',
          'Single-window CA execution across MCA, Income Tax, GST & RBI',
        ],
      },
    ],
    [
      filteredMatrixRows.length,
      visibleStructures.length,
      filteredTaxRows.length,
      filteredCorporateRows.length,
      filteredExitRoutes.length,
      showResidentContent,
      showForeignContent,
    ]
  );

  const activeTopicIndex = useMemo(
    () => (activeTopicId ? topicCards.findIndex((t) => t.id === activeTopicId) : -1),
    [activeTopicId, topicCards]
  );

  const activeTopicMeta = activeTopicIndex >= 0 ? topicCards[activeTopicIndex] : null;

  // Lock background scroll & enable Escape / Arrow keyboard navigation while modal is open
  useEffect(() => {
    if (!activeTopicId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveTopicId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeTopicId]);

  // Reset modal inner scroll to top whenever user switches topics inside the modal
  useEffect(() => {
    if (activeTopicId && modalBodyRef.current) {
      modalBodyRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeTopicId]);

  const openTopic = (id: IndiaTopicId) => {
    if (activeTopicId) {
      const currIdx = topicCards.findIndex((t) => t.id === activeTopicId);
      const nextIdx = topicCards.findIndex((t) => t.id === id);
      setTopicDirection(nextIdx >= currIdx ? 1 : -1);
    } else {
      setTopicDirection(1);
    }
    setActiveTopicId(id);
  };

  const stepTopic = (delta: -1 | 1) => {
    if (activeTopicIndex < 0) return;
    const nextIdx = activeTopicIndex + delta;
    if (nextIdx < 0 || nextIdx >= topicCards.length) return;
    setTopicDirection(delta);
    setActiveTopicId(topicCards[nextIdx].id);
  };

  const scrollToEnquiry = () => {
    setActiveTopicId(null);
    window.setTimeout(() => {
      const el = document.getElementById('india-enquiry');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderTopicContent = (topicId: IndiaTopicId) => {
    switch (topicId) {
      case 'india-snapshot':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {INDIA_SNAPSHOT_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 p-5 flex flex-col justify-between gap-2.5"
                >
                  <p className="text-xs font-mono font-semibold text-[#9A742B] dark:text-[#E5C987]">
                    {fact.label}
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#0B1D33] dark:text-[#FFFFFF] font-semibold">
                    {fact.value}
                  </p>
                  {fact.citation && (
                    <p className="text-xs font-mono text-[#263445]/70 dark:text-[#FFFFFF]/65">
                      {fact.citation}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                  Investment Climate Overview
                </h3>
                <AudienceTextTag audience="Both" />
              </div>
              <ul className="space-y-3 text-[15px] leading-[1.7] text-[#263445] dark:text-[#FFFFFF]/88">
                {INDIA_INVESTMENT_CLIMATE.map((line, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="text-[#9A742B] dark:text-[#E5C987] font-bold shrink-0" aria-hidden="true">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {dailyRules && dailyRules.updates.length > 0 && (
              <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#C9A45C]/35 p-6 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3.5 border-b border-[#0B1D33]/10 dark:border-white/10">
                  <h3 className="font-display text-xl font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                    Latest Regulatory &amp; Tax Updates
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#9A742B] dark:text-[#E5C987] tabular-nums">
                    Effective {dailyRules.updatedForDate}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dailyRules.updates.map((upd) => (
                    <div
                      key={`${upd.title}-${upd.effectiveDate}`}
                      className="rounded-xl bg-[#F5F7FA] dark:bg-[#0B1D33] border border-[#0B1D33]/10 dark:border-white/10 p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-[15.5px] font-bold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                          {upd.title}
                        </h4>
                        <span className="font-mono text-[11px] font-semibold text-[#9A742B] dark:text-[#E5C987] shrink-0">
                          {upd.category}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-[#263445]/75 dark:text-[#FFFFFF]/65">
                        {upd.authority} · {upd.effectiveDate}
                      </p>
                      <p className="text-[14px] leading-[1.6] text-[#263445] dark:text-[#FFFFFF]/88">
                        {upd.summary}
                      </p>
                    </div>
                  ))}
                </div>
                {dailyRules.sources.length > 0 && (
                  <div className="pt-3 border-t border-[#0B1D33]/10 dark:border-white/10 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                    <span className="font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                      Official Sources:
                    </span>
                    {dailyRules.sources.map((src) => (
                      <a
                        key={src.uri}
                        href={src.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[#9A742B] dark:text-[#E5C987] hover:underline truncate max-w-[260px]"
                      >
                        {src.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-4">
              <h3 className="font-display text-xl font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                Primary Regulators &amp; Statutory Authorities
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {INDIA_REGULATORS.map((reg) => (
                  <div
                    key={reg.abbreviation}
                    className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 p-5 space-y-2.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-display text-[16px] font-bold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                        {reg.name}
                      </h4>
                      <span className="font-mono text-xs font-semibold text-[#9A742B] dark:text-[#E5C987] shrink-0">
                        {reg.abbreviation}
                      </span>
                    </div>
                    <p className="text-[14px] leading-[1.6] text-[#263445]/85 dark:text-[#FFFFFF]/82">
                      {reg.mandate}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'audience-matrix':
        return (
          <div className="space-y-4">
            <p className="text-[14px] font-mono text-[#263445]/80 dark:text-[#FFFFFF]/75 tabular-nums">
              Showing {filteredMatrixRows.length} of {AUDIENCE_MATRIX_ROWS.length} Indian legal structures (filtered by: {audienceFilter})
            </p>
            <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1260px] text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="bg-[#0B1D33] text-[#FFFFFF] text-[13px] border-b border-[#C9A45C]/40">
                      <th className="sticky left-0 z-10 bg-[#0B1D33] px-4 py-4 font-semibold w-[195px] border-r border-white/10">
                        Structure
                      </th>
                      <th className="px-4 py-4 font-semibold w-[175px]">Governing Law</th>
                      <th className="px-4 py-4 font-semibold w-[145px]">Liability</th>
                      <th className="px-4 py-4 font-semibold w-[140px]">Min. Members</th>
                      <th className="px-4 py-4 font-semibold w-[175px]">
                        Min. Directors (Resident Rule)
                      </th>
                      <th className="px-4 py-4 font-semibold w-[150px]">Min. Capital</th>
                      <th className="px-4 py-4 font-semibold w-[135px]">Resident Indian Allowed?</th>
                      <th className="px-4 py-4 font-semibold w-[210px]">
                        Foreign Individual / Entity Allowed? (Automatic / Approval)
                      </th>
                      <th className="px-4 py-4 font-semibold w-[180px]">NRI / OCI Position</th>
                      <th className="px-4 py-4 font-semibold w-[185px]">Best Suited For</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0B1D33]/10 dark:divide-white/10">
                    {filteredMatrixRows.map((row, idx) => (
                      <tr
                        key={row.structure}
                        className={
                          idx % 2 === 0
                            ? 'bg-[#FFFFFF] dark:bg-[#102B49]'
                            : 'bg-[#F5F7FA]/75 dark:bg-[#0B1D33]/55'
                        }
                      >
                        <td className="sticky left-0 z-10 px-4 py-4 align-top font-display font-semibold text-[15px] text-[#0B1D33] dark:text-[#FFFFFF] bg-inherit border-r border-[#0B1D33]/10 dark:border-white/10">
                          <div>{row.structure}</div>
                          <div className="mt-1">
                            <AudienceTextTag audience={row.audience} />
                          </div>
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/82 font-mono text-xs leading-relaxed">
                          {row.governingLaw}
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 leading-[1.6]">
                          {row.liability}
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 tabular-nums leading-[1.6]">
                          {row.minMembers}
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 tabular-nums leading-[1.6]">
                          {row.minDirectors}
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 tabular-nums leading-[1.6]">
                          {row.minCapital}
                        </td>
                        <td className="px-4 py-4 align-top text-[#0B1D33] dark:text-[#FFFFFF] font-semibold leading-[1.6]">
                          {row.residentAllowed}
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 leading-[1.6]">
                          {row.foreignAllowed}
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 leading-[1.6]">
                          {row.nriOciPosition}
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 leading-[1.6]">
                          {row.bestSuitedFor}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'incorporation-overview':
        return (
          <div className="space-y-8">
            <div
              role="tablist"
              aria-label="Select Indian incorporation structure"
              className="flex flex-wrap gap-2"
            >
              {visibleStructures.map((item) => {
                const selected = item.id === activeStructure.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_SNAPPY}
                    onClick={() => setActiveStructureId(item.id)}
                    className={`relative px-4 py-2.5 text-[13.5px] font-semibold rounded-xl border transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                      selected
                        ? 'border-[#0B1D33] dark:border-[#E5C987] text-[#FFFFFF] dark:text-[#0B1D33] shadow-sm'
                        : 'bg-[#FFFFFF] dark:bg-[#102B49] text-[#263445] dark:text-[#FFFFFF]/85 border-[#0B1D33]/12 dark:border-white/14 hover:border-[#C9A45C]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="india-modal-structure-tab"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-xl bg-[#0B1D33] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987]"
                      />
                    )}
                    <span className="relative z-10">{item.title}</span>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStructure.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_LUX }}
                className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 p-6 sm:p-7 space-y-6"
              >
                <div className="space-y-2 pb-5 border-b border-[#0B1D33]/10 dark:border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold tracking-[-0.015em] text-[#0B1D33] dark:text-[#FFFFFF]">
                      {activeStructure.title}
                    </h3>
                    <AudienceTextTag audience={activeStructure.audience} />
                  </div>
                  <p className="text-[13px] font-mono font-medium text-[#9A742B] dark:text-[#E5C987]">
                    {activeStructure.governingLaw}
                  </p>
                  <p className="text-[15px] text-[#263445] dark:text-[#FFFFFF]/88 leading-[1.65] pt-1">
                    {activeStructure.summary}
                  </p>
                </div>

                <div
                  className={`grid grid-cols-1 ${
                    showResidentContent &&
                    showForeignContent &&
                    activeStructure.residentPart &&
                    activeStructure.foreignPart
                      ? 'lg:grid-cols-2'
                      : ''
                  } gap-6`}
                >
                  {showResidentContent && activeStructure.residentPart && (
                    <div className="rounded-xl bg-[#F5F7FA] dark:bg-[#0B1D33] border border-[#0B1D33]/10 dark:border-white/10 p-5 sm:p-6 space-y-5">
                      <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#0B1D33]/10 dark:border-white/10">
                        <h4 className="font-display text-lg font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                          Part A: For Indian Residents
                        </h4>
                        <AudienceTextTag audience="Resident" />
                      </div>

                      <div className="space-y-2.5">
                        <p className="font-display text-[14.5px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
                          Documents Required
                        </p>
                        <ul className="space-y-2 text-[14px] leading-[1.6] text-[#263445] dark:text-[#FFFFFF]/88">
                          {activeStructure.residentPart.documents.map((doc, i) => (
                            <li key={i} className="flex gap-2.5">
                              <span className="text-[#9A742B] dark:text-[#E5C987] font-bold shrink-0" aria-hidden="true">•</span>
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5">
                        <p className="font-display text-[14.5px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
                          Members, Directors &amp; Digital Credentials
                        </p>
                        <ul className="space-y-2 text-[14px] leading-[1.6] text-[#263445] dark:text-[#FFFFFF]/88">
                          {activeStructure.residentPart.officersAndCredentials.map((item, i) => (
                            <li key={i} className="flex gap-2.5">
                              <span className="text-[#9A742B] dark:text-[#E5C987] font-bold shrink-0" aria-hidden="true">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5">
                        <p className="font-display text-[14.5px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
                          Incorporation Step Headings
                        </p>
                        <ol className="space-y-2 text-[14px] leading-[1.6] text-[#0B1D33] dark:text-[#FFFFFF]/92 font-medium">
                          {activeStructure.residentPart.stepHeadings.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                      </div>

                      <div className="grid grid-cols-1 gap-3 pt-4 border-t border-[#0B1D33]/10 dark:border-white/10 text-[14px] leading-relaxed">
                        <div>
                          <span className="font-semibold text-[#0B1D33] dark:text-[#E5C987]">
                            Government Fees &amp; Stamp Duty:{' '}
                          </span>
                          <span className="text-[#263445] dark:text-[#FFFFFF]/88 tabular-nums">
                            {activeStructure.residentPart.governmentFees}
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#0B1D33] dark:text-[#E5C987]">
                            Professional Fee Range:{' '}
                          </span>
                          <span className="text-[#263445] dark:text-[#FFFFFF]/88 font-mono text-[13.5px] tabular-nums">
                            {activeStructure.residentPart.professionalFeeRange}
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#0B1D33] dark:text-[#E5C987]">
                            Indicative Timeline:{' '}
                          </span>
                          <span className="text-[#263445] dark:text-[#FFFFFF]/88 font-mono text-[13.5px] tabular-nums">
                            {activeStructure.residentPart.timelineWorkingDays}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {showForeignContent && activeStructure.foreignPart && (
                    <div className="rounded-xl bg-[#F5F7FA] dark:bg-[#0B1D33] border border-[#C9A45C]/35 p-5 sm:p-6 space-y-5">
                      <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#0B1D33]/10 dark:border-white/10">
                        <h4 className="font-display text-lg font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                          Part B: For Foreign Individuals, Entities &amp; NRIs / OCIs
                        </h4>
                        <AudienceTextTag audience="Foreign" />
                      </div>

                      <div className="space-y-2.5">
                        <p className="font-display text-[14.5px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
                          Documents &amp; Legalisation Required
                        </p>
                        <ul className="space-y-2 text-[14px] leading-[1.6] text-[#263445] dark:text-[#FFFFFF]/88">
                          {activeStructure.foreignPart.documents.map((doc, i) => (
                            <li key={i} className="flex gap-2.5">
                              <span className="text-[#9A742B] dark:text-[#E5C987] font-bold shrink-0" aria-hidden="true">•</span>
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5">
                        <p className="font-display text-[14.5px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
                          Nationality, Residency &amp; Director Rules
                        </p>
                        <ul className="space-y-2 text-[14px] leading-[1.6] text-[#263445] dark:text-[#FFFFFF]/88">
                          {activeStructure.foreignPart.nationalityAndResidencyRules.map((rule, i) => (
                            <li key={i} className="flex gap-2.5">
                              <span className="text-[#9A742B] dark:text-[#E5C987] font-bold shrink-0" aria-hidden="true">•</span>
                              <span>{rule}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5">
                        <p className="font-display text-[14.5px] font-semibold text-[#9A742B] dark:text-[#E5C987]">
                          Cross-Border Incorporation Step Headings
                        </p>
                        <ol className="space-y-2 text-[14px] leading-[1.6] text-[#0B1D33] dark:text-[#FFFFFF]/92 font-medium">
                          {activeStructure.foreignPart.stepHeadings.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                      </div>

                      <div className="grid grid-cols-1 gap-3 pt-4 border-t border-[#0B1D33]/10 dark:border-white/10 text-[14px] leading-relaxed">
                        <div>
                          <span className="font-semibold text-[#0B1D33] dark:text-[#E5C987]">
                            Government Fees &amp; Stamp Duty:{' '}
                          </span>
                          <span className="text-[#263445] dark:text-[#FFFFFF]/88 tabular-nums">
                            {activeStructure.foreignPart.governmentFees}
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#0B1D33] dark:text-[#E5C987]">
                            Professional Fee Range:{' '}
                          </span>
                          <span className="text-[#263445] dark:text-[#FFFFFF]/88 font-mono text-[13.5px] tabular-nums">
                            {activeStructure.foreignPart.professionalFeeRange}
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#0B1D33] dark:text-[#E5C987]">
                            Indicative Timeline:{' '}
                          </span>
                          <span className="text-[#263445] dark:text-[#FFFFFF]/88 font-mono text-[13.5px] tabular-nums">
                            {activeStructure.foreignPart.timelineWorkingDays}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                  Post-Incorporation Mandatory Filings &amp; Registrations
                </h3>
                <AudienceTextTag audience="Both" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {POST_INCORPORATION_ITEMS.map((post) => (
                  <div
                    key={post.item}
                    className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 p-5 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-[16px] font-bold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                        {post.item}
                      </h4>
                      <AudienceTextTag audience={post.audience} />
                    </div>
                    <p className="text-[13px] font-mono font-semibold text-[#9A742B] dark:text-[#E5C987] tabular-nums">
                      Due: {post.timeline}
                    </p>
                    <p className="text-[14px] leading-[1.6] text-[#263445]/85 dark:text-[#FFFFFF]/82">
                      {post.details}
                    </p>
                    <p className="text-xs font-mono text-[#263445]/70 dark:text-[#FFFFFF]/65">
                      {post.citation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'tax-compliances':
        return (
          <div className="space-y-8">
            <p className="text-[14px] font-mono text-[#263445]/80 dark:text-[#FFFFFF]/75 tabular-nums">
              {filteredTaxRows.length} tax obligations shown · Unified Tax Year: 01-Apr to 31-Mar (Income-tax Act, 2025)
            </p>
            <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1040px] text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="bg-[#0B1D33] text-[#FFFFFF] text-[13px] border-b border-[#C9A45C]/40">
                      <th className="sticky left-0 z-10 bg-[#0B1D33] px-4 py-4 font-semibold w-[250px] border-r border-white/10">
                        Compliance &amp; Statutory Citation
                      </th>
                      <th className="px-4 py-4 font-semibold w-[105px]">Applicable To</th>
                      <th className="px-4 py-4 font-semibold w-[175px]">Frequency</th>
                      <th className="px-4 py-4 font-semibold w-[220px]">Due Date / Threshold</th>
                      <th className="px-4 py-4 font-semibold w-[140px]">Authority</th>
                      <th className="px-4 py-4 font-semibold w-[235px]">Penalty for Default</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0B1D33]/10 dark:divide-white/10">
                    {filteredTaxRows.map((row, idx) => (
                      <tr
                        key={row.compliance}
                        className={
                          idx % 2 === 0
                            ? 'bg-[#FFFFFF] dark:bg-[#102B49]'
                            : 'bg-[#F5F7FA] dark:bg-[#0B1D33]'
                        }
                      >
                        <td
                          className={`sticky left-0 z-10 px-4 py-4 align-top border-r border-[#0B1D33]/10 dark:border-white/10 ${
                            idx % 2 === 0
                              ? 'bg-[#FFFFFF] dark:bg-[#102B49]'
                              : 'bg-[#F5F7FA] dark:bg-[#0B1D33]'
                          }`}
                        >
                          <div className="font-display font-semibold text-[15px] leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                            {row.compliance}
                          </div>
                          <div className="mt-1 font-mono text-xs text-[#9A742B] dark:text-[#E5C987] leading-relaxed">
                            {row.citation}
                          </div>
                        </td>
                        <td className="px-4 py-4 align-top">
                          <AudienceTextTag audience={row.applicableTo} />
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 leading-[1.6]">
                          {row.frequency}
                        </td>
                        <td className="px-4 py-4 align-top text-[#0B1D33] dark:text-[#FFFFFF]/92 font-mono text-[13px] font-semibold tabular-nums leading-[1.6]">
                          {row.dueDate}
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 font-medium leading-[1.6]">
                          {row.authority}
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 leading-[1.6]">
                          {row.penalty}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 p-6 sm:p-7 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#0B1D33]/10 dark:border-white/10">
                <div>
                  <p className="text-[13px] font-mono font-semibold text-[#9A742B] dark:text-[#E5C987]">
                    Income-tax Act, 2025 (Tax Year 2026-27 onwards)
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                    Individual Taxpayers — Resident, NRI &amp; Non-Resident Overview
                  </h3>
                </div>
                <AudienceTextTag audience="Both" />
              </div>

              <div className="rounded-xl border border-[#0B1D33]/12 dark:border-white/14 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left border-collapse text-[14px]">
                    <thead>
                      <tr className="bg-[#0B1D33] text-[#FFFFFF] text-[13px] border-b border-[#C9A45C]/35">
                        <th className="px-4 py-3.5 font-semibold">Total Taxable Income (INR)</th>
                        <th className="px-4 py-3.5 font-semibold">
                          Default New Tax Regime (Income-tax Act, 2025, s.202)
                        </th>
                        <th className="px-4 py-3.5 font-semibold">
                          Optional Old Tax Regime (Individuals Below 60 Years)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0B1D33]/10 dark:divide-white/10">
                      {INDIVIDUAL_TAX_SLABS.map((slab, idx) => (
                        <tr
                          key={slab.incomeSlab}
                          className={
                            idx % 2 === 0
                              ? 'bg-[#FFFFFF] dark:bg-[#102B49]'
                              : 'bg-[#F5F7FA]/75 dark:bg-[#0B1D33]/55'
                          }
                        >
                          <td className="px-4 py-3 font-mono text-[13.5px] tabular-nums font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                            {slab.incomeSlab}
                          </td>
                          <td className="px-4 py-3 font-mono text-[13.5px] tabular-nums font-semibold text-[#9A742B] dark:text-[#E5C987]">
                            {slab.newRegimeRate}
                          </td>
                          <td className="px-4 py-3 text-[14px] text-[#263445] dark:text-[#FFFFFF]/85 tabular-nums">
                            {slab.oldRegimeRate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredIndividualBlocks.map((block) => (
                  <div
                    key={block.title}
                    className="rounded-xl bg-[#F5F7FA] dark:bg-[#0B1D33] border border-[#0B1D33]/10 dark:border-white/10 p-5 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-[16.5px] font-bold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                        {block.title}
                      </h4>
                      <AudienceTextTag audience={block.audience} />
                    </div>
                    <p className="text-xs font-mono font-medium text-[#9A742B] dark:text-[#E5C987]">
                      {block.citation}
                    </p>
                    <ul className="space-y-2 text-[14px] leading-[1.6] text-[#263445] dark:text-[#FFFFFF]/88">
                      {block.points.map((pt, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span className="text-[#9A742B] dark:text-[#E5C987] font-bold shrink-0" aria-hidden="true">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'corporate-compliances':
        return (
          <div className="space-y-4">
            <p className="text-[14px] font-mono text-[#263445]/80 dark:text-[#FFFFFF]/75 tabular-nums">
              {filteredCorporateRows.length} statutory filings &amp; corporate governance obligations
            </p>
            <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1040px] text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="bg-[#0B1D33] text-[#FFFFFF] text-[13px] border-b border-[#C9A45C]/40">
                      <th className="sticky left-0 z-10 bg-[#0B1D33] px-4 py-4 font-semibold w-[250px] border-r border-white/10">
                        Compliance &amp; Statutory Citation
                      </th>
                      <th className="px-4 py-4 font-semibold w-[105px]">Applicable To</th>
                      <th className="px-4 py-4 font-semibold w-[175px]">Frequency</th>
                      <th className="px-4 py-4 font-semibold w-[220px]">Due Date / Trigger</th>
                      <th className="px-4 py-4 font-semibold w-[140px]">Authority</th>
                      <th className="px-4 py-4 font-semibold w-[235px]">Penalty for Default</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0B1D33]/10 dark:divide-white/10">
                    {filteredCorporateRows.map((row, idx) => (
                      <tr
                        key={row.compliance}
                        className={
                          idx % 2 === 0
                            ? 'bg-[#FFFFFF] dark:bg-[#102B49]'
                            : 'bg-[#F5F7FA] dark:bg-[#0B1D33]'
                        }
                      >
                        <td
                          className={`sticky left-0 z-10 px-4 py-4 align-top border-r border-[#0B1D33]/10 dark:border-white/10 ${
                            idx % 2 === 0
                              ? 'bg-[#FFFFFF] dark:bg-[#102B49]'
                              : 'bg-[#F5F7FA] dark:bg-[#0B1D33]'
                          }`}
                        >
                          <div className="font-display font-semibold text-[15px] leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                            {row.compliance}
                          </div>
                          <div className="mt-1 font-mono text-xs text-[#9A742B] dark:text-[#E5C987] leading-relaxed">
                            {row.citation}
                          </div>
                        </td>
                        <td className="px-4 py-4 align-top">
                          <AudienceTextTag audience={row.applicableTo} />
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 leading-[1.6]">
                          {row.frequency}
                        </td>
                        <td className="px-4 py-4 align-top text-[#0B1D33] dark:text-[#FFFFFF]/92 font-mono text-[13px] font-semibold tabular-nums leading-[1.6]">
                          {row.dueDate}
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 font-medium leading-[1.6]">
                          {row.authority}
                        </td>
                        <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 leading-[1.6]">
                          {row.penalty}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'cross-border-fema':
        return (
          <div className="space-y-8">
            {showResidentContent && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                    Part A: Outbound &amp; Cross-Border Rules for Indian Residents
                  </h3>
                  <AudienceTextTag audience="Resident" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {FEMA_RESIDENT_ITEMS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 p-6 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-[17px] font-bold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                          {item.title}
                        </h4>
                        <AudienceTextTag audience={item.audience} />
                      </div>
                      <p className="text-xs font-mono font-medium text-[#9A742B] dark:text-[#E5C987]">
                        {item.citation}
                      </p>
                      <p className="text-[14.5px] leading-[1.6] text-[#0B1D33] dark:text-[#FFFFFF]/92 font-semibold">
                        {item.summary}
                      </p>
                      <ul className="space-y-2 text-[14px] leading-[1.6] text-[#263445] dark:text-[#FFFFFF]/85">
                        {item.keyPoints.map((pt, i) => (
                          <li key={i} className="flex gap-2.5">
                            <span className="text-[#9A742B] dark:text-[#E5C987] font-bold shrink-0" aria-hidden="true">•</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showForeignContent && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                    Part B: Inbound Rules for Foreign Individuals, Entities &amp; NRIs / OCIs
                  </h3>
                  <AudienceTextTag audience="Foreign" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {FEMA_FOREIGN_ITEMS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#C9A45C]/30 p-6 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-[17px] font-bold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                          {item.title}
                        </h4>
                        <AudienceTextTag audience={item.audience} />
                      </div>
                      <p className="text-xs font-mono font-medium text-[#9A742B] dark:text-[#E5C987]">
                        {item.citation}
                      </p>
                      <p className="text-[14.5px] leading-[1.6] text-[#0B1D33] dark:text-[#FFFFFF]/92 font-semibold">
                        {item.summary}
                      </p>
                      <ul className="space-y-2 text-[14px] leading-[1.6] text-[#263445] dark:text-[#FFFFFF]/85">
                        {item.keyPoints.map((pt, i) => (
                          <li key={i} className="flex gap-2.5">
                            <span className="text-[#9A742B] dark:text-[#E5C987] font-bold shrink-0" aria-hidden="true">•</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case 'accounting-audit':
        return (
          <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[840px] text-left border-collapse text-[14px]">
                <thead>
                  <tr className="bg-[#0B1D33] text-[#FFFFFF] text-[13px] border-b border-[#C9A45C]/40">
                    <th className="px-4 py-4 font-semibold w-[235px]">Area &amp; Citation</th>
                    <th className="px-4 py-4 font-semibold w-[95px]">Audience</th>
                    <th className="px-4 py-4 font-semibold">Statutory Requirement</th>
                    <th className="px-4 py-4 font-semibold w-[300px]">Threshold / Period / Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0B1D33]/10 dark:divide-white/10">
                  {ACCOUNTING_AUDIT_ITEMS.map((item, idx) => (
                    <tr
                      key={item.topic}
                      className={
                        idx % 2 === 0
                          ? 'bg-[#FFFFFF] dark:bg-[#102B49]'
                          : 'bg-[#F5F7FA]/75 dark:bg-[#0B1D33]/55'
                      }
                    >
                      <td className="px-4 py-4 align-top">
                        <div className="font-display font-semibold text-[15px] leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                          {item.topic}
                        </div>
                        <div className="mt-1 font-mono text-xs text-[#9A742B] dark:text-[#E5C987] leading-relaxed">
                          {item.citation}
                        </div>
                      </td>
                      <td className="px-4 py-4 align-top">
                        <AudienceTextTag audience={item.audience} />
                      </td>
                      <td className="px-4 py-4 align-top text-[#263445] dark:text-[#FFFFFF]/88 leading-[1.6]">
                        {item.rule}
                      </td>
                      <td className="px-4 py-4 align-top text-[#0B1D33] dark:text-[#FFFFFF]/92 tabular-nums leading-[1.6]">
                        {item.thresholdOrTimeline}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'winding-up-exit':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredExitRoutes.map((route) => (
              <div
                key={route.route}
                className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 p-6 space-y-4"
              >
                <div className="space-y-1.5 pb-4 border-b border-[#0B1D33]/10 dark:border-white/10">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-[17px] font-bold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                      {route.route}
                    </h3>
                    <AudienceTextTag audience={route.audience} />
                  </div>
                  <p className="text-xs font-mono font-medium text-[#9A742B] dark:text-[#E5C987]">
                    {route.citation}
                  </p>
                  <p className="text-[13px] font-mono font-semibold text-[#0B1D33] dark:text-[#FFFFFF]/92 tabular-nums">
                    Timeline: {route.indicativeTimeline}
                  </p>
                </div>

                <ol className="space-y-2.5 text-[14px] leading-[1.6] text-[#263445] dark:text-[#FFFFFF]/88">
                  {route.stepHeadings.map((step, idx) => (
                    <li key={idx} className="font-medium">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        );

      case 'india-faqs':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {showResidentContent && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-1">
                  <h3 className="font-display text-xl font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                    For Indian Residents
                  </h3>
                  <AudienceTextTag audience="Resident" />
                </div>
                <div className="space-y-3">
                  {RESIDENT_FAQS.map((faq) => {
                    const isOpen = Boolean(openFaqIds[faq.id]);
                    return (
                      <div
                        key={faq.id}
                        className="rounded-xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => toggleFaq(faq.id)}
                          aria-expanded={isOpen}
                          className="w-full px-5 py-4 text-left flex items-start justify-between gap-3 hover:bg-[#F5F7FA]/60 dark:hover:bg-[#0B1D33]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                        >
                          <span className="font-display text-[15.5px] font-semibold text-[#0B1D33] dark:text-[#FFFFFF] leading-snug">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#9A742B] dark:text-[#E5C987] shrink-0 mt-1 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 pb-5 pt-2 border-t border-[#0B1D33]/8 dark:border-white/10 space-y-2.5">
                                <p className="text-[14.5px] leading-[1.7] text-[#263445] dark:text-[#FFFFFF]/88">
                                  {faq.answer}
                                </p>
                                <p className="text-xs font-mono font-medium text-[#9A742B] dark:text-[#E5C987]">
                                  {faq.citation}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {showForeignContent && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-1">
                  <h3 className="font-display text-xl font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                    For Foreign Individuals, Entities &amp; NRIs / OCIs
                  </h3>
                  <AudienceTextTag audience="Foreign" />
                </div>
                <div className="space-y-3">
                  {FOREIGN_FAQS.map((faq) => {
                    const isOpen = Boolean(openFaqIds[faq.id]);
                    return (
                      <div
                        key={faq.id}
                        className="rounded-xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#C9A45C]/30 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => toggleFaq(faq.id)}
                          aria-expanded={isOpen}
                          className="w-full px-5 py-4 text-left flex items-start justify-between gap-3 hover:bg-[#F5F7FA]/60 dark:hover:bg-[#0B1D33]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                        >
                          <span className="font-display text-[15.5px] font-semibold text-[#0B1D33] dark:text-[#FFFFFF] leading-snug">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#9A742B] dark:text-[#E5C987] shrink-0 mt-1 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 pb-5 pt-2 border-t border-[#0B1D33]/8 dark:border-white/10 space-y-2.5">
                                <p className="text-[14.5px] leading-[1.7] text-[#263445] dark:text-[#FFFFFF]/88">
                                  {faq.answer}
                                </p>
                                <p className="text-xs font-mono font-medium text-[#9A742B] dark:text-[#E5C987]">
                                  {faq.citation}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );

      case 'how-we-help':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {showResidentContent && (
                <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#0B1D33]/10 dark:border-white/10">
                    <h3 className="font-display text-lg font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                      For Indian Residents
                    </h3>
                    <AudienceTextTag audience="Resident" />
                  </div>
                  <ul className="space-y-2.5 text-[14px] leading-[1.6] text-[#263445] dark:text-[#FFFFFF]/88">
                    {HOW_WE_HELP_RESIDENT.map((item, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="text-[#9A742B] dark:text-[#E5C987] font-bold shrink-0" aria-hidden="true">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {showForeignContent && (
                <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#C9A45C]/35 p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#0B1D33]/10 dark:border-white/10">
                    <h3 className="font-display text-lg font-bold text-[#0B1D33] dark:text-[#FFFFFF]">
                      For Foreign Individuals and Companies
                    </h3>
                    <AudienceTextTag audience="Foreign" />
                  </div>
                  <ul className="space-y-2.5 text-[14px] leading-[1.6] text-[#263445] dark:text-[#FFFFFF]/88">
                    {HOW_WE_HELP_FOREIGN.map((item, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="text-[#9A742B] dark:text-[#E5C987] font-bold shrink-0" aria-hidden="true">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-2xl bg-[#0B1D33] text-[#FFFFFF] border border-[#C9A45C]/40 p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-white/15">
                  <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
                    Common Compliance Retainer
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#E5C987]">Both</span>
                </div>
                <ul className="space-y-2.5 text-[14px] leading-[1.6] text-[#FFFFFF]/88">
                  {HOW_WE_HELP_RETAINER.map((item, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="text-[#E5C987] font-bold shrink-0" aria-hidden="true">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B1D33] text-[#FFFFFF] border border-[#C9A45C]/40 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-display text-lg font-bold text-[#FFFFFF]">
                  Ready to proceed with your India mandate?
                </p>
                <p className="text-[14px] text-[#FFFFFF]/82">
                  Jump directly to our India CA enquiry desk for a tailored fee proposal and timeline.
                </p>
              </div>
              <button
                type="button"
                onClick={scrollToEnquiry}
                className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1D33] bg-gradient-to-r from-[#C9A45C] to-[#E5C987] rounded-xl whitespace-nowrap shrink-0"
              >
                <span>Open Enquiry Form</span>
                <ArrowRight className="w-4 h-4 text-[#0B1D33]" aria-hidden="true" />
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="relative isolate">
      {/* FULL-PAGE AMBIENT LANDMARK BACKDROP */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <ResilientImage
          key="bg-india"
          src={country.image}
          alt=""
          fallbackLabel={country.name}
          className="w-full h-full object-cover object-center scale-105 opacity-[0.24] dark:opacity-[0.26] blur-[1.5px]"
        />
        <div className="absolute inset-0 bg-[#F5F7FA]/78 dark:bg-[#0B1D33]/84" />
      </div>

      {/* HERO WITH EXECUTIVE 4-METRIC SNAPSHOT STRIP */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#0B1D33] text-[#FFFFFF] border-b border-[#C9A45C]/30 min-h-[460px] sm:min-h-[500px] flex flex-col justify-between"
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            key="hero-india"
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
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1D33]/88 via-[#0B1D33]/56 to-[#0B1D33]/24"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1D33]/86 via-transparent to-[#0B1D33]/44"
          />
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-10 sm:pb-14">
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
                htmlFor="india-country-switcher"
                className="text-xs font-medium text-[#FFFFFF]/80 whitespace-nowrap"
              >
                Switch Jurisdiction
              </label>
              <select
                id="india-country-switcher"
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
                        <option key={`sw-in-${region.code}-${j.slug}`} value={j.slug}>
                          {j.flag} {j.name}
                        </option>
                      );
                    })}
                  </optgroup>
                ))}
              </select>
            </div>
          </motion.div>

          {/* Hero Title + Primary CTA */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.36, delay: 0.04, ease: EASE_LUX }}
                className="text-[13px] sm:text-sm font-semibold tracking-wide text-[#E5C987]"
              >
                Chartered Accountant Corporate, Tax &amp; Compliance Guide · Resident &amp; Foreign / NRI / OCI
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.44, delay: 0.08, ease: EASE_LUX }}
                className="mt-3 font-display text-[clamp(2.35rem,4.6vw,3.9rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#FFFFFF] text-balance drop-shadow-[0_2px_14px_rgba(11,29,51,0.55)]"
              >
                🇮🇳 India Incorporation, Tax &amp; Regulatory Reference
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.4, delay: 0.12, ease: EASE_LUX }}
                className="mt-4 text-base sm:text-[17px] leading-[1.65] text-[#FFFFFF]/92 max-w-2xl"
              >
                Statutory tables, entity setup guides, Income-tax Act 2025 rates, FEMA rules, and recurring compliance calendars for resident and foreign founders.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPEAT}
                transition={{ duration: 0.36, delay: 0.16, ease: EASE_LUX }}
                className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] font-mono text-[#E5C987]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{country.imageCaption}</span>
                </span>
                <span className="text-white/40" aria-hidden="true">·</span>
                <span>Income-tax Act, 2025</span>
              </motion.div>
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
                onClick={scrollToEnquiry}
                className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B1D33] bg-gradient-to-r from-[#C9A45C] to-[#E5C987] hover:shadow-[0_10px_28px_rgba(201,164,92,0.38)] rounded-xl transition-all whitespace-nowrap shrink-0"
              >
                <span>Speak with Our India CA Desk</span>
                <ArrowRight className="w-4 h-4 text-[#0B1D33]" aria-hidden="true" />
              </motion.button>
            </motion.div>
          </div>

          {/* 4-Metric Headline Snapshot Strip (Key Highlights Outside) */}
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#0B1D33]/10 dark:divide-white/10">
              {[
                {
                  label: 'Governing Authorities',
                  value: 'MCA / ROC · RBI · CBDT & CBIC',
                  mono: false,
                  gold: false,
                },
                {
                  label: 'Headline Corporate Tax',
                  value: dailyRules?.headlineCorporateTax || '22% (25.17% effective)',
                  mono: true,
                  gold: true,
                },
                {
                  label: 'Standard Incorporation',
                  value: dailyRules?.standardTimeline || '10–15 Working Days (SPICe+)',
                  mono: true,
                  gold: false,
                },
                {
                  label: 'Foreign Investment Route',
                  value: '100% Automatic (Most Sectors)',
                  mono: false,
                  gold: true,
                },
              ].map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -2 }}
                  viewport={VIEWPORT_REPEAT}
                  transition={{ delay: 0.2 + idx * 0.04, duration: 0.32, ease: EASE_LUX }}
                  className="p-4 sm:p-5 transition-colors duration-200 hover:bg-[#F5F7FA]/80 dark:hover:bg-[#0B1D33]/55"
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

      {/* MAIN INTERACTIVE BOX HUB + CONSULTATION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 space-y-16">
        {/* SECTION HEADER + AUDIENCE FILTER */}
        <section aria-labelledby="india-modules-heading" className="space-y-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2
                id="india-modules-heading"
                className="font-display text-3xl sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1D33] dark:text-[#FFFFFF] text-balance"
              >
                Explore India Incorporation, Tax &amp; Compliance Topics
              </h2>
            </div>

            {/* Interactive Segmented Audience Filter */}
            <div className="flex items-center gap-3 self-start lg:self-auto shrink-0">
              <span className="text-[13px] font-semibold text-[#263445]/80 dark:text-[#FFFFFF]/75 whitespace-nowrap">
                Audience:
              </span>
              <div
                role="tablist"
                aria-label="Filter India advisory content by audience"
                className="inline-flex items-center gap-1 p-1.5 rounded-xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 shadow-xs"
              >
                {(['All', 'Resident', 'Foreign'] as AudienceFilter[]).map((option) => {
                  const isActive = audienceFilter === option;
                  const label =
                    option === 'All'
                      ? 'All'
                      : option === 'Resident'
                        ? 'Resident'
                        : 'Foreign / NRI';
                  return (
                    <button
                      key={option}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setAudienceFilter(option)}
                      className={`relative px-3.5 py-2 text-[13px] font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                        isActive
                          ? 'text-[#FFFFFF] dark:text-[#0B1D33]'
                          : 'text-[#263445] dark:text-[#FFFFFF]/80 hover:text-[#0B1D33] dark:hover:text-[#E5C987]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="india-audience-pill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-lg bg-[#0B1D33] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <GoldDividerLine className="max-w-[180px]" />

          {/* 10 CLICKABLE INTERACTIVE MODULE BOXES (BALANCED 2-COLUMN GRID) */}
          <StaggerContainer
            className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
            staggerDelay={0.045}
          >
            {topicCards.map((card) => {
              const Icon = card.Icon;
              return (
                <StaggerItem key={card.id} yOffset={16}>
                  <SpotlightCard
                    hoverLift={-5}
                    className="group h-full rounded-2xl bg-[#FFFFFF] dark:bg-[#102B49] border border-[#0B1D33]/12 dark:border-white/14 hover:border-[#C9A45C]/80 hover:shadow-xl transition-all duration-300"
                  >
                    <button
                      type="button"
                      onClick={() => openTopic(card.id)}
                      className="relative z-10 w-full h-full text-left p-6 sm:p-7 flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] rounded-2xl"
                    >
                      {/* Top Gold Hover Hairline */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="w-10 h-10 rounded-xl bg-[#0B1D33] dark:bg-[#0B1D33] border border-[#C9A45C]/45 grid place-items-center text-[#E5C987] group-hover:scale-105 transition-transform duration-300 shrink-0">
                              <Icon className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <span className="font-mono text-xs font-semibold text-[#9A742B] dark:text-[#E5C987] tabular-nums">
                              Module {card.number}
                            </span>
                          </div>
                          <AudienceTextTag audience={card.audience} />
                        </div>

                        <div>
                          <h3 className="font-display text-xl sm:text-[22px] font-bold tracking-[-0.015em] text-[#0B1D33] dark:text-[#FFFFFF] group-hover:text-[#9A742B] dark:group-hover:text-[#E5C987] transition-colors leading-snug">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-[14.5px] leading-[1.6] text-[#263445]/85 dark:text-[#FFFFFF]/80">
                            {card.subtitle}
                          </p>
                        </div>

                        {/* Concise Key Highlights Preview */}
                        <ul className="pt-3.5 border-t border-[#0B1D33]/10 dark:border-white/10 space-y-2">
                          {card.highlights.map((hl) => (
                            <li
                              key={hl}
                              className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#0B1D33] dark:text-[#FFFFFF]/90 font-medium"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#C9A45C] shrink-0 mt-[7px]"
                                aria-hidden="true"
                              />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-[#0B1D33]/8 dark:border-white/10 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#9A742B] dark:text-[#E5C987] group-hover:text-[#0B1D33] dark:group-hover:text-[#FFFFFF] transition-colors">
                          <BookOpen className="w-4 h-4" aria-hidden="true" />
                          <span>View Details</span>
                        </span>
                        <ArrowRight
                          className="w-4 h-4 text-[#9A742B] dark:text-[#E5C987] transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </section>

        {/* DIRECT CONSULTATION CTA + ENQUIRY FORM + DISCLAIMER */}
        <section className="space-y-8">
          <Reveal className="rounded-2xl bg-[#0B1D33] text-[#FFFFFF] border border-[#C9A45C]/40 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                Planning an India Incorporation, Cross-Border Structure, or Annual Compliance Review?
              </h3>
              <p className="text-[14.5px] sm:text-[15px] text-[#FFFFFF]/85 leading-[1.65]">
                Consult the BSG BizSetupGlobal Chartered Accountant desk for a structured fee proposal, FEMA route assessment, and statutory timeline tailored to your resident or foreign ownership profile.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_SNAPPY}
              onClick={scrollToEnquiry}
              className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B1D33] bg-gradient-to-r from-[#C9A45C] to-[#E5C987] rounded-xl transition-all whitespace-nowrap shrink-0"
            >
              <span>Schedule an India Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#0B1D33]" aria-hidden="true" />
            </motion.button>
          </Reveal>

          <div id="india-enquiry" className="scroll-mt-28">
            <ContactForm defaultCountrySlug="india" />
          </div>
        </section>
      </div>

      {/* SMOOTH ANIMATED MODULE DOSSIER OVERLAY (Portaled above sticky header) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeTopicId && activeTopicMeta && (
              <motion.div
                key="india-dossier-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: EASE_LUX }}
                onClick={() => setActiveTopicId(null)}
                className="fixed inset-0 z-[100] bg-[#0B1D33]/74 backdrop-blur-md p-3 sm:p-6 lg:p-8 flex items-center justify-center"
                role="dialog"
                aria-modal="true"
                aria-labelledby="india-modal-title"
              >
            <motion.div
              key="india-dossier-sheet"
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 22, scale: 0.965 }}
              transition={{ type: 'spring', stiffness: 330, damping: 29, mass: 0.85 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl max-h-[90vh] rounded-3xl bg-[#F5F7FA] dark:bg-[#0B1D33] border border-[#C9A45C]/45 shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Champagne Gold Top Accent Bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px] bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent"
              />

              {/* Sticky Modal Header */}
              <div className="shrink-0 bg-[#FFFFFF] dark:bg-[#102B49] border-b border-[#0B1D33]/12 dark:border-white/14 px-5 sm:px-7 py-4 sm:py-5 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="w-11 h-11 rounded-xl bg-[#0B1D33] border border-[#C9A45C]/50 grid place-items-center text-[#E5C987] shrink-0 mt-0.5">
                      <activeTopicMeta.Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-xs font-semibold text-[#9A742B] dark:text-[#E5C987] tabular-nums">
                        India Advisory · Module {activeTopicMeta.number} of 10
                      </p>
                      <h2
                        id="india-modal-title"
                        className="mt-0.5 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0B1D33] dark:text-[#FFFFFF] leading-snug"
                      >
                        {activeTopicMeta.title}
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    {/* Inline Audience Switcher inside Modal */}
                    <div
                      role="tablist"
                      aria-label="Filter modal content by audience"
                      className="hidden md:inline-flex items-center gap-1 p-1 rounded-lg bg-[#F5F7FA] dark:bg-[#0B1D33] border border-[#0B1D33]/12 dark:border-white/12"
                    >
                      {(['All', 'Resident', 'Foreign'] as AudienceFilter[]).map((option) => {
                        const isActive = audienceFilter === option;
                        const label =
                          option === 'All'
                            ? 'All'
                            : option === 'Resident'
                              ? 'Resident'
                              : 'Foreign / NRI';
                        return (
                          <button
                            key={option}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setAudienceFilter(option)}
                            className={`relative px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                              isActive
                                ? 'text-[#FFFFFF] dark:text-[#0B1D33]'
                                : 'text-[#263445] dark:text-[#FFFFFF]/80 hover:text-[#0B1D33] dark:hover:text-[#E5C987]'
                            }`}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="india-modal-audience-pill"
                                transition={SPRING_SNAPPY}
                                className="absolute inset-0 rounded-md bg-[#0B1D33] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987]"
                              />
                            )}
                            <span className="relative z-10">{label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06, rotate: 90 }}
                      whileTap={{ scale: 0.92 }}
                      transition={SPRING_SNAPPY}
                      onClick={() => setActiveTopicId(null)}
                      aria-label="Close India advisory module"
                      className="w-10 h-10 rounded-xl bg-[#F5F7FA] dark:bg-[#0B1D33] border border-[#0B1D33]/14 dark:border-white/14 text-[#0B1D33] dark:text-[#FFFFFF] hover:border-[#C9A45C] hover:text-[#9A742B] dark:hover:text-[#E5C987] grid place-items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                    >
                      <X className="w-5 h-5" aria-hidden="true" />
                    </motion.button>
                  </div>
                </div>

                {/* Mobile Audience Switcher inside Modal */}
                <div
                  role="tablist"
                  aria-label="Filter modal content by audience on mobile"
                  className="md:hidden inline-flex items-center gap-1 p-1 rounded-lg bg-[#F5F7FA] dark:bg-[#0B1D33] border border-[#0B1D33]/12 dark:border-white/12 self-start"
                >
                  {(['All', 'Resident', 'Foreign'] as AudienceFilter[]).map((option) => {
                    const isActive = audienceFilter === option;
                    const label =
                      option === 'All'
                        ? 'All'
                        : option === 'Resident'
                          ? 'Resident'
                          : 'Foreign / NRI';
                    return (
                      <button
                        key={`mob-${option}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setAudienceFilter(option)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-[#0B1D33] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987] text-[#FFFFFF] dark:text-[#0B1D33]'
                            : 'text-[#263445] dark:text-[#FFFFFF]/80'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {/* Compact Horizontal Module Switcher Rail */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  {topicCards.map((t) => {
                    const isCurrent = t.id === activeTopicId;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => openTopic(t.id)}
                        className={`relative px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                          isCurrent
                            ? 'text-[#FFFFFF] dark:text-[#0B1D33]'
                            : 'text-[#263445]/80 dark:text-[#FFFFFF]/75 hover:text-[#0B1D33] dark:hover:text-[#FFFFFF] bg-[#F5F7FA] dark:bg-[#0B1D33]/65'
                        }`}
                      >
                        {isCurrent && (
                          <motion.span
                            layoutId="india-modal-topic-pill"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 rounded-lg bg-[#0B1D33] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987]"
                          />
                        )}
                        <span className="relative z-10">
                          {t.number}. {t.shortTitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scrollable Modal Body with Smooth Directional Topic Cross-Fade */}
              <div
                ref={modalBodyRef}
                className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 sm:py-8"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeTopicId}
                    initial={{ opacity: 0, x: topicDirection * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: topicDirection * -24 }}
                    transition={{ duration: 0.24, ease: EASE_LUX }}
                  >
                    {renderTopicContent(activeTopicId)}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Sticky Modal Footer: Prev / Next Topic Navigation */}
              <div className="shrink-0 bg-[#FFFFFF] dark:bg-[#102B49] border-t border-[#0B1D33]/12 dark:border-white/14 px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    whileHover={activeTopicIndex <= 0 ? undefined : { x: -2 }}
                    whileTap={activeTopicIndex <= 0 ? undefined : { scale: 0.96 }}
                    transition={SPRING_SNAPPY}
                    onClick={() => stepTopic(-1)}
                    disabled={activeTopicIndex <= 0}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-semibold rounded-lg border border-[#0B1D33]/15 dark:border-white/15 text-[#0B1D33] dark:text-[#FFFFFF] hover:border-[#C9A45C] disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Previous Module</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={activeTopicIndex >= topicCards.length - 1 ? undefined : { x: 2 }}
                    whileTap={activeTopicIndex >= topicCards.length - 1 ? undefined : { scale: 0.96 }}
                    transition={SPRING_SNAPPY}
                    onClick={() => stepTopic(1)}
                    disabled={activeTopicIndex >= topicCards.length - 1}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-semibold rounded-lg bg-[#0B1D33] hover:bg-[#102B49] text-[#FFFFFF] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987] dark:text-[#0B1D33] disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap"
                  >
                    <span>Next Module</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </motion.button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={scrollToEnquiry}
                    className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#9A742B] dark:text-[#E5C987] hover:text-[#0B1D33] dark:hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
                  >
                    <span>Enquire with India CA Desk</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTopicId(null)}
                    className="px-4 py-2 text-[13px] font-semibold rounded-lg bg-[#F5F7FA] dark:bg-[#0B1D33] border border-[#0B1D33]/12 dark:border-white/14 text-[#0B1D33] dark:text-[#FFFFFF] hover:border-[#C9A45C] transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
