import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarClock,
  Check,
  Clock,
  FileCheck2,
  FileText,
  GitCommitHorizontal,
  LayoutGrid,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { IncorporationStep, Jurisdiction } from '../data/types';
import {
  EASE_LUX,
  Reveal,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
  VIEWPORT_REPEAT,
} from './MotionPrimitives';

type WorkflowPhaseKey = 'prep' | 'filing' | 'approval' | 'compliance';

interface WorkflowPhaseMeta {
  key: WorkflowPhaseKey;
  label: string;
  shortLabel: string;
  summary: string;
  Icon: typeof FileText;
}

const WORKFLOW_PHASES: WorkflowPhaseMeta[] = [
  {
    key: 'prep',
    label: 'Document Prep',
    shortLabel: 'Document Prep',
    summary: 'Entity structuring, name clearance, promoter KYC & notarization',
    Icon: FileText,
  },
  {
    key: 'filing',
    label: 'Statutory Filing',
    shortLabel: 'Filing',
    summary: 'Submission of formation dossier, charter & officer consents',
    Icon: Send,
  },
  {
    key: 'approval',
    label: 'Registry Approval',
    shortLabel: 'Approval',
    summary: 'Certificate of Incorporation, tax IDs & statutory registration',
    Icon: BadgeCheck,
  },
  {
    key: 'compliance',
    label: 'Banking & Compliance',
    shortLabel: 'Compliance',
    summary: 'Corporate bank onboarding, capital filings & recurring governance',
    Icon: ShieldCheck,
  },
];

function classifyStepPhase(
  step: IncorporationStep,
  index: number,
  total: number
): WorkflowPhaseKey {
  const haystack = `${step.title} ${step.deliverable} ${step.description}`.toLowerCase();

  if (
    index === total - 1 ||
    haystack.includes('compliance') ||
    haystack.includes('auditor') ||
    haystack.includes('fc-gpr') ||
    haystack.includes('calendar') ||
    haystack.includes('banking') ||
    haystack.includes('bank account')
  ) {
    if (
      index < total - 1 &&
      (haystack.includes('tax') || haystack.includes('vat') || haystack.includes('gst')) &&
      !haystack.includes('calendar') &&
      !haystack.includes('auditor')
    ) {
      return 'approval';
    }
    return 'compliance';
  }

  if (
    index === 0 ||
    haystack.includes('kyc') ||
    haystack.includes('apostille') ||
    haystack.includes('notariz') ||
    haystack.includes('name') ||
    haystack.includes('structur') ||
    haystack.includes('document') ||
    haystack.includes('dsc')
  ) {
    return 'prep';
  }

  if (
    haystack.includes('certificate') ||
    haystack.includes('approval') ||
    haystack.includes('tax') ||
    haystack.includes('vat') ||
    haystack.includes('gst') ||
    haystack.includes('license')
  ) {
    return index <= Math.floor(total / 2) ? 'filing' : 'approval';
  }

  const ratio = total > 1 ? index / (total - 1) : 0;
  if (ratio <= 0.25) return 'prep';
  if (ratio <= 0.55) return 'filing';
  if (ratio <= 0.8) return 'approval';
  return 'compliance';
}

interface IncorporationRoadmapProps {
  country: Jurisdiction;
  onJumpToSection: (sectionId: string) => void;
}

export function IncorporationRoadmap({
  country,
  onJumpToSection,
}: IncorporationRoadmapProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'interactive' | 'overview'>('interactive');
  const [direction, setDirection] = useState<1 | -1>(1);

  const steps = country.incorporationSteps;
  const totalSteps = steps.length;

  // Reset interactive state whenever the selected country changes
  useEffect(() => {
    setActiveIndex(0);
    setDirection(1);
  }, [country.slug]);

  const enrichedSteps = useMemo(() => {
    return steps.map((step, idx) => {
      const phaseKey = classifyStepPhase(step, idx, totalSteps);
      const phaseMeta =
        WORKFLOW_PHASES.find((p) => p.key === phaseKey) || WORKFLOW_PHASES[0];
      return {
        ...step,
        index: idx,
        phaseKey,
        phaseMeta,
      };
    });
  }, [steps, totalSteps]);

  const activeStep = enrichedSteps[activeIndex] || enrichedSteps[0];
  const activePhaseIdx = WORKFLOW_PHASES.findIndex(
    (p) => p.key === activeStep?.phaseKey
  );

  const progressFraction =
    totalSteps > 1 ? activeIndex / (totalSteps - 1) : 1;

  const selectStep = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(totalSteps - 1, nextIdx));
    setDirection(clamped >= activeIndex ? 1 : -1);
    setActiveIndex(clamped);
  };

  const handlePhaseJump = (phaseKey: WorkflowPhaseKey) => {
    const firstMatchIdx = enrichedSteps.findIndex((s) => s.phaseKey === phaseKey);
    if (firstMatchIdx !== -1) {
      selectStep(firstMatchIdx);
      return;
    }
    // Fallback proportional jump if a country combines phases
    const phasePos = WORKFLOW_PHASES.findIndex((p) => p.key === phaseKey);
    const approxIdx = Math.round(
      (phasePos / (WORKFLOW_PHASES.length - 1)) * Math.max(0, totalSteps - 1)
    );
    selectStep(approxIdx);
  };

  const contextualHighlights = useMemo(() => {
    if (!activeStep) return { heading: '', items: [] as string[], actionLabel: '', targetId: 'country-contact' };

    if (activeStep.phaseKey === 'prep') {
      return {
        heading: `Key Promoter Inputs (${country.name})`,
        items: country.requiredDocuments.slice(0, 3),
        actionLabel: 'Review Full KYC Checklist',
        targetId: 'country-contact',
      };
    }

    if (activeStep.phaseKey === 'filing' || activeStep.phaseKey === 'approval') {
      return {
        heading: 'Regulatory Benchmarks at This Stage',
        items: [
          `Governing Registry: ${country.governingAuthority}`,
          `Local Governance: ${country.residentDirectorRule}`,
          `Target Turnaround: ${country.standardTimeline}`,
        ],
        actionLabel: 'Explore Entity Structures',
        targetId: 'overview-entities',
      };
    }

    return {
      heading: 'Post-Incorporation Statutory Duties',
      items: country.complianceItems
        .slice(0, 3)
        .map((c) => `${c.obligation} — ${c.frequency}`),
      actionLabel: 'Inspect Compliance Calendar',
      targetId: 'compliance-calendar',
    };
  }, [activeStep, country]);

  if (!activeStep) return null;

  const ActivePhaseIcon = activeStep.phaseMeta.Icon;

  return (
    <section
      id="incorporation-roadmap"
      className="py-16 sm:py-20 bg-[#FFFFFF]/90 dark:bg-[#0B1D33]/86 backdrop-blur-[2px] border-b border-[#0B1D33]/10 dark:border-white/10 scroll-mt-28 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Mode / Walkthrough Controls */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#9A742B] dark:text-[#E5C987]">
              Interactive Incorporation Workflow
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1D33] dark:text-[#FFFFFF] text-balance">
              {country.name} Step-by-Step Incorporation Roadmap
            </h2>
            <p className="mt-2.5 text-[15px] sm:text-base text-[#263445]/85 dark:text-[#FFFFFF]/80 leading-[1.65]">
              Trace each milestone from document preparation and statutory filing through registry approval and ongoing compliance.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div
              role="group"
              aria-label="Roadmap display mode"
              className="inline-flex items-center p-1.5 rounded-xl bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/12 dark:border-white/12"
            >
              {(
                [
                  { id: 'interactive', label: 'Visual Flow', Icon: GitCommitHorizontal },
                  { id: 'overview', label: `All Steps (${totalSteps})`, Icon: LayoutGrid },
                ] as const
              ).map(({ id, label, Icon }) => {
                const isSelected = viewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setViewMode(id)}
                    className={`relative inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                      isSelected
                        ? 'text-[#FFFFFF] dark:text-[#0B1D33] font-semibold'
                        : 'text-[#263445]/85 dark:text-[#FFFFFF]/78 hover:text-[#0B1D33] dark:hover:text-[#FFFFFF]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="roadmap-view-pill"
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
          </div>
        </Reveal>

        {/* Quiet Metadata Telemetry Bar (Unboxed Typography with Separators) */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[13.5px] text-[#263445]/80 dark:text-[#FFFFFF]/75 border-y border-[#0B1D33]/10 dark:border-white/10 py-3.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
              {country.flag} {country.name} Standard Timeline:
            </span>
            <span className="font-mono tabular-nums text-[#9A742B] dark:text-[#E5C987] font-semibold">
              {country.standardTimeline}
            </span>
            <span aria-hidden="true" className="text-[#0B1D33]/25 dark:text-white/25">
              ·
            </span>
            <span className="font-mono tabular-nums font-medium">
              {totalSteps} Statutory Milestones
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'interactive' ? (
            <motion.div
              key="interactive-roadmap"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_LUX }}
              className="mt-8 space-y-6"
            >
              {/* 4-Phase Macro Workflow Ribbon (Document Prep -> Filing -> Approval -> Compliance) */}
              <div
                aria-label="Incorporation workflow phases"
                className="grid grid-cols-2 lg:grid-cols-4 gap-3"
              >
                {WORKFLOW_PHASES.map((phase, idx) => {
                  const PhaseIcon = phase.Icon;
                  const isCurrentPhase = idx === activePhaseIdx;
                  const isCompletedPhase = idx < activePhaseIdx;

                  return (
                    <motion.button
                      key={phase.key}
                      type="button"
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      transition={SPRING_SNAPPY}
                      onClick={() => handlePhaseJump(phase.key)}
                      className={`group relative overflow-hidden text-left rounded-xl px-4 py-3.5 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                        isCurrentPhase
                          ? 'bg-[#0B1D33] dark:bg-[#102B49] border-[#C9A45C] text-[#FFFFFF] shadow-sm'
                          : isCompletedPhase
                          ? 'bg-[#FFFFFF] dark:bg-[#0B1D33] border-[#C9A45C]/45 text-[#0B1D33] dark:text-[#FFFFFF] hover:border-[#C9A45C]'
                          : 'bg-[#FFFFFF]/80 dark:bg-[#0B1D33]/70 border-[#0B1D33]/10 dark:border-white/10 text-[#263445] dark:text-[#FFFFFF]/75 hover:border-[#C9A45C]/60'
                      }`}
                    >
                      {isCurrentPhase && (
                        <motion.span
                          layoutId={`roadmap-active-phase-${country.slug}`}
                          transition={SPRING_SNAPPY}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#C9A45C] via-[#E5C987] to-[#C9A45C]"
                        />
                      )}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <PhaseIcon
                            className={`w-4 h-4 shrink-0 ${
                              isCurrentPhase
                                ? 'text-[#E5C987]'
                                : isCompletedPhase
                                ? 'text-[#9A742B] dark:text-[#E5C987]'
                                : 'text-[#263445]/60 dark:text-[#FFFFFF]/60 group-hover:text-[#9A742B]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="font-display text-[14.5px] font-semibold truncate">
                            {phase.label}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                            isCurrentPhase
                              ? 'text-[#E5C987]'
                              : isCompletedPhase
                              ? 'text-[#9A742B] dark:text-[#E5C987]'
                              : 'text-[#263445]/50 dark:text-[#FFFFFF]/45'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-snug line-clamp-2 ${
                          isCurrentPhase
                            ? 'text-[#FFFFFF]/80'
                            : 'text-[#263445]/75 dark:text-[#FFFFFF]/68'
                        }`}
                      >
                        {phase.summary}
                      </p>
                    </motion.button>
                  );
                })}
              </div>

              {/* Connected Visual Stepper Canvas */}
              <div className="relative rounded-2xl bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/12 dark:border-white/12 shadow-sm overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent"
                />

                {/* Horizontal Node Track (Desktop) / Scrollable Node Track (Mobile) */}
                <div className="px-5 sm:px-8 pt-7 pb-6 border-b border-[#0B1D33]/10 dark:border-white/10">
                  <div className="relative">
                    {/* Background Connecting Line (Desktop) */}
                    <div
                      aria-hidden="true"
                      className="hidden md:block absolute top-6 left-8 right-8 h-[2px] bg-[#0B1D33]/12 dark:bg-white/12 rounded-full overflow-hidden"
                    >
                      <motion.div
                        initial={false}
                        animate={{ scaleX: progressFraction }}
                        transition={{ duration: 0.35, ease: EASE_LUX }}
                        className="w-full h-full origin-left bg-gradient-to-r from-[#C9A45C] to-[#E5C987]"
                      />
                    </div>

                    {/* Vertical Connecting Rail (Mobile) */}
                    <div
                      aria-hidden="true"
                      className="md:hidden absolute left-[2.1rem] top-7 bottom-7 w-[2px] bg-[#0B1D33]/12 dark:bg-white/12 rounded-full overflow-hidden"
                    >
                      <motion.div
                        initial={false}
                        animate={{ scaleY: progressFraction }}
                        transition={{ duration: 0.35, ease: EASE_LUX }}
                        className="w-full h-full origin-top bg-gradient-to-b from-[#C9A45C] to-[#E5C987]"
                      />
                    </div>

                    <div
                      role="tablist"
                      aria-label={`${country.name} incorporation milestones`}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                          e.preventDefault();
                          selectStep(activeIndex + 1);
                        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                          e.preventDefault();
                          selectStep(activeIndex - 1);
                        }
                      }}
                      className={`grid grid-cols-1 gap-3 md:gap-4 ${
                        totalSteps <= 4
                          ? 'md:grid-cols-4'
                          : totalSteps >= 6
                          ? 'md:grid-cols-6'
                          : 'md:grid-cols-5'
                      }`}
                    >
                      {enrichedSteps.map((step, idx) => {
                        const isActive = idx === activeIndex;
                        const isPast = idx < activeIndex;

                        return (
                          <button
                            key={step.stepNumber}
                            role="tab"
                            type="button"
                            aria-selected={isActive}
                            onClick={() => selectStep(idx)}
                            className={`group relative flex md:flex-col items-center md:items-center text-left md:text-center gap-3.5 md:gap-2.5 p-3 md:p-2 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                              isActive
                                ? 'bg-[#F5F7FA] md:bg-transparent dark:bg-[#102B49]/75 md:dark:bg-transparent'
                                : 'hover:bg-[#F5F7FA]/75 md:hover:bg-transparent dark:hover:bg-[#102B49]/40 md:dark:hover:bg-transparent'
                            }`}
                          >
                            {/* Node Circle with Gliding Active Halo */}
                            <div className="relative z-10 flex items-center justify-center shrink-0">
                              {isActive && (
                                <motion.span
                                  layoutId={`roadmap-active-node-halo-${country.slug}`}
                                  transition={SPRING_SNAPPY}
                                  aria-hidden="true"
                                  className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#C9A45C]/55 bg-[#C9A45C]/10"
                                />
                              )}
                              <motion.div
                                animate={{
                                  scale: isActive ? 1.08 : 1,
                                }}
                                whileHover={{ scale: isActive ? 1.1 : 1.06 }}
                                whileTap={{ scale: 0.94 }}
                                transition={SPRING_SNAPPY}
                                className={`relative z-10 w-11 h-11 md:w-12 md:h-12 rounded-full border-2 grid place-items-center font-mono text-xs font-semibold tabular-nums transition-colors ${
                                  isActive
                                    ? 'bg-[#0B1D33] dark:bg-gradient-to-br dark:from-[#C9A45C] dark:to-[#E5C987] border-[#C9A45C] text-[#E5C987] dark:text-[#0B1D33] shadow-md'
                                    : isPast
                                    ? 'bg-[#FFFFFF] dark:bg-[#102B49] border-[#C9A45C] text-[#0B1D33] dark:text-[#E5C987]'
                                    : 'bg-[#FFFFFF] dark:bg-[#0B1D33] border-[#0B1D33]/20 dark:border-white/20 text-[#263445]/75 dark:text-[#FFFFFF]/70 group-hover:border-[#C9A45C]'
                                }`}
                              >
                                {step.stepNumber}
                              </motion.div>
                            </div>

                            {/* Step Label + Timeframe */}
                            <div className="min-w-0 flex-1 md:flex-initial">
                              <p
                                className={`font-mono text-xs tabular-nums transition-colors ${
                                  isActive
                                    ? 'text-[#9A742B] dark:text-[#E5C987] font-semibold'
                                    : 'text-[#263445]/65 dark:text-[#FFFFFF]/60'
                                }`}
                              >
                                {step.timeframe}
                              </p>
                              <p
                                className={`mt-1 text-[13px] font-semibold leading-snug line-clamp-2 transition-colors ${
                                  isActive
                                    ? 'text-[#0B1D33] dark:text-[#FFFFFF]'
                                    : 'text-[#263445]/85 dark:text-[#FFFFFF]/78 group-hover:text-[#0B1D33] dark:group-hover:text-[#FFFFFF]'
                                }`}
                              >
                                {step.title}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Active Stage Interactive Dossier Panel */}
                <div className="p-6 sm:p-8">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${country.slug}-${activeStep.stepNumber}`}
                      initial={{ opacity: 0, x: direction * 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -18 }}
                      transition={{ duration: 0.22, ease: EASE_LUX }}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                    >
                      {/* Left Column: Stage Details & Statutory Specs */}
                      <div className="lg:col-span-7 space-y-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5 text-[13px] text-[#263445]/75 dark:text-[#FFFFFF]/75">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-[#9A742B] dark:text-[#E5C987]">
                              <ActivePhaseIcon className="w-4 h-4" aria-hidden="true" />
                              <span>{activeStep.phaseMeta.label}</span>
                            </span>
                            <span aria-hidden="true" className="text-[#0B1D33]/25 dark:text-white/25">
                              ·
                            </span>
                            <span className="font-mono tabular-nums font-medium">
                              Step {activeStep.stepNumber} of {String(totalSteps).padStart(2, '0')}
                            </span>
                            <span aria-hidden="true" className="text-[#0B1D33]/25 dark:text-white/25">
                              ·
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[#0B1D33] dark:text-[#FFFFFF] font-semibold">
                              <Clock className="w-3.5 h-3.5 text-[#9A742B] dark:text-[#E5C987]" aria-hidden="true" />
                              {activeStep.timeframe}
                            </span>
                          </div>

                          <h3 className="mt-3 font-display text-2xl sm:text-[30px] font-bold tracking-[-0.02em] text-[#0B1D33] dark:text-[#FFFFFF] leading-tight text-balance">
                            {activeStep.stepNumber}. {activeStep.title}
                          </h3>

                          <p className="mt-3.5 text-[15.5px] sm:text-base leading-[1.7] text-[#263445] dark:text-[#FFFFFF]/85 max-w-2xl">
                            {activeStep.description}
                          </p>
                        </div>

                        {/* Authority & Deliverable Tonal Specification Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#0B1D33]/10 dark:border-white/10">
                          <div className="rounded-xl bg-[#F5F7FA]/90 dark:bg-[#102B49]/70 border border-[#0B1D33]/8 dark:border-white/10 p-4 space-y-1.5">
                            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#9A742B] dark:text-[#E5C987]">
                              <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Governing Authority</span>
                            </p>
                            <p className="font-display text-[15px] font-semibold text-[#0B1D33] dark:text-[#FFFFFF] leading-snug">
                              {activeStep.authority}
                            </p>
                          </div>

                          <div className="rounded-xl bg-[#F5F7FA]/90 dark:bg-[#102B49]/70 border border-[#0B1D33]/8 dark:border-white/10 p-4 space-y-1.5">
                            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#9A742B] dark:text-[#E5C987]">
                              <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Official Deliverable</span>
                            </p>
                            <p className="font-display text-[15px] font-semibold text-[#0B1D33] dark:text-[#FFFFFF] leading-snug">
                              {activeStep.deliverable}
                            </p>
                          </div>
                        </div>

                        {/* Interactive Step Navigation + Readiness Mark */}
                        <div className="pt-5 border-t border-[#0B1D33]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <motion.button
                              type="button"
                              whileHover={activeIndex === 0 ? undefined : { x: -2 }}
                              whileTap={activeIndex === 0 ? undefined : { scale: 0.96 }}
                              transition={SPRING_SNAPPY}
                              onClick={() => selectStep(activeIndex - 1)}
                              disabled={activeIndex === 0}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[13px] font-semibold rounded-lg border border-[#0B1D33]/15 dark:border-white/15 text-[#0B1D33] dark:text-[#FFFFFF] hover:border-[#C9A45C] disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Previous</span>
                            </motion.button>
                            <motion.button
                              type="button"
                              whileHover={activeIndex === totalSteps - 1 ? undefined : { x: 2 }}
                              whileTap={activeIndex === totalSteps - 1 ? undefined : { scale: 0.96 }}
                              transition={SPRING_SNAPPY}
                              onClick={() => selectStep(activeIndex + 1)}
                              disabled={activeIndex === totalSteps - 1}
                              className="btn-gold-shimmer inline-flex items-center gap-1.5 px-4 py-2.5 text-[13px] font-semibold rounded-lg bg-[#0B1D33] hover:bg-[#102B49] text-[#FFFFFF] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987] dark:text-[#0B1D33] disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                            >
                              <span>Next Stage</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </motion.button>
                          </div>
                        </div>
                      </div>

                      {/* Right Column: Contextual Country Execution Checklist & CTA */}
                      <div className="lg:col-span-5 pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#0B1D33]/10 dark:border-white/10 lg:pl-8 space-y-5">
                        <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#0B1D33]/10 dark:border-white/10">
                          <p className="font-display text-[15px] font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                            {contextualHighlights.heading}
                          </p>
                          <CalendarClock
                            className="w-4 h-4 text-[#9A742B] dark:text-[#E5C987] shrink-0"
                            aria-hidden="true"
                          />
                        </div>

                        <ul className="space-y-3">
                          {contextualHighlights.items.map((item, itemIdx) => (
                            <motion.li
                              key={item}
                              initial={{ opacity: 0, x: 8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.04 + itemIdx * 0.05, duration: 0.24, ease: EASE_LUX }}
                              className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#263445] dark:text-[#FFFFFF]/88"
                            >
                              <Check
                                className="w-4 h-4 text-[#9A742B] dark:text-[#E5C987] shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </motion.li>
                          ))}
                        </ul>

                        <div className="pt-4 border-t border-[#0B1D33]/10 dark:border-white/10 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.02, y: -1 }}
                            whileTap={{ scale: 0.97 }}
                            transition={SPRING_SNAPPY}
                            onClick={() => onJumpToSection('country-contact')}
                            className="btn-gold-shimmer w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-[13.5px] font-semibold rounded-lg bg-[#0B1D33] hover:bg-[#102B49] text-[#FFFFFF] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987] dark:text-[#0B1D33] transition-colors whitespace-nowrap"
                          >
                            <span>Start {country.name} Incorporation</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#E5C987] dark:text-[#0B1D33]" aria-hidden="true" />
                          </motion.button>

                          {contextualHighlights.targetId !== 'country-contact' && (
                            <button
                              type="button"
                              onClick={() => onJumpToSection(contextualHighlights.targetId)}
                              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-semibold rounded-lg bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/15 dark:border-white/15 text-[#0B1D33] dark:text-[#E5C987] hover:border-[#C9A45C] transition-colors whitespace-nowrap"
                            >
                              <span>{contextualHighlights.actionLabel}</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="overview-roadmap"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_LUX }}
              className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {enrichedSteps.map((step, idx) => {
                const PhaseIcon = step.phaseMeta.Icon;

                return (
                  <motion.article
                    key={step.stepNumber}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_REPEAT}
                    whileHover={{ y: -5 }}
                    transition={{
                      delay: Math.min(idx * 0.04, 0.2),
                      duration: 0.34,
                      ease: EASE_LUX,
                      y: SPRING_SMOOTH,
                    }}
                    className="group relative h-full rounded-2xl bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/10 dark:border-white/12 hover:border-[#C9A45C]/70 hover:shadow-md p-6 flex flex-col justify-between space-y-5 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="w-9 h-9 rounded-full bg-[#0B1D33] dark:bg-[#102B49] border border-[#C9A45C]/55 grid place-items-center font-mono text-xs font-semibold text-[#E5C987] tabular-nums">
                            {step.stepNumber}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A742B] dark:text-[#E5C987]">
                            <PhaseIcon className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{step.phaseMeta.shortLabel}</span>
                          </span>
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#263445]/75 dark:text-[#FFFFFF]/75 tabular-nums">
                          {step.timeframe}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-[19px] font-bold leading-snug text-[#0B1D33] dark:text-[#FFFFFF]">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.6] text-[#263445]/85 dark:text-[#FFFFFF]/80">
                        {step.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#0B1D33]/10 dark:border-white/10 space-y-2.5 text-[13px]">
                      <div className="flex items-center gap-2 text-[#263445]/80 dark:text-[#FFFFFF]/75">
                        <Building2
                          className="w-3.5 h-3.5 text-[#9A742B] dark:text-[#E5C987] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{step.authority}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#0B1D33] dark:text-[#FFFFFF] font-semibold">
                        <FileCheck2
                          className="w-3.5 h-3.5 text-[#9A742B] dark:text-[#E5C987] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{step.deliverable}</span>
                      </div>
                      <div className="pt-2 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveIndex(idx);
                            setViewMode('interactive');
                          }}
                          className="inline-flex items-center gap-1 font-semibold text-[#9A742B] dark:text-[#E5C987] hover:text-[#0B1D33] dark:hover:text-[#FFFFFF] transition-colors"
                        >
                          <span>Inspect Stage</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
