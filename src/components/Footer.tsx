import { Moon, Sun, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  GoldDividerLine,
  Reveal,
  SPRING_SNAPPY,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onSelectCountry: (slug: string) => void;
}

const FEATURED_GLOBAL_LINKS = [
  { label: 'UAE Business Setup', slug: 'united-arab-emirates' },
  { label: 'USA Business Setup', slug: 'united-states' },
  { label: 'UK Business Setup', slug: 'united-kingdom' },
  { label: 'Singapore Business Setup', slug: 'singapore' },
  { label: 'Hong Kong Business Setup', slug: 'hong-kong' },
  { label: 'Canada Business Setup', slug: 'canada' },
  { label: 'Germany Business Setup', slug: 'germany' },
  { label: 'Australia Business Setup', slug: 'australia' },
];

export function Footer({
  isDark,
  onToggleTheme,
  onNavigateHome,
  onSelectCountry,
}: FooterProps) {
  return (
    <footer className="relative bg-[#F5F7FA] dark:bg-[#0B1D33] text-[#263445] dark:text-[#F5F7FA]/80 border-t border-[#0B1D33]/10 dark:border-[#C9A45C]/20 overflow-hidden transition-colors duration-300">
      <GoldDividerLine
        origin="center"
        className="absolute inset-x-0 top-0 via-[#C9A45C] from-transparent to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-12 gap-10" staggerDelay={0.07}>
          {/* Brand Column */}
          <StaggerItem className="md:col-span-4 space-y-5">
            <motion.a
              href="/"
              whileHover={{ x: 2 }}
              transition={SPRING_SNAPPY}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="inline-flex items-center gap-3 text-[#0B1D33] dark:text-[#FFFFFF] group"
            >
              <span className="w-10 h-10 rounded-lg border border-[#C9A45C] bg-[#0B1D33] dark:bg-[#102B49] grid place-items-center text-[#E5C987] font-display text-sm font-semibold tracking-wider group-hover:bg-[#102B49] group-hover:shadow-[0_0_16px_rgba(201,164,92,0.28)] transition-all">
                BSG
              </span>
              <span>
                <span className="block font-display text-base font-semibold tracking-tight text-[#0B1D33] dark:text-[#FFFFFF]">
                  BSG BizSetupGlobal
                </span>
                <span className="block text-xs text-[#263445]/75 dark:text-[#F5F7FA]/65">
                  Chartered Accountants
                </span>
              </span>
            </motion.a>

            <p className="text-xs leading-relaxed text-[#263445]/80 dark:text-[#F5F7FA]/70 max-w-xs">
              Global company incorporation, tax structuring, financial reporting, and regulatory compliance across 18 international markets worldwide. Supported by PSMG &amp; Associates, Chartered Accountants.
            </p>

            <div className="space-y-1 text-xs font-mono">
              <a
                href="mailto:contact@bizsetupglobal.com"
                className="block text-[#0B1D33] dark:text-[#E5C987] hover:underline"
              >
                contact@bizsetupglobal.com
              </a>
              <a
                href="tel:+919008742316"
                className="block text-[#263445] dark:text-[#F5F7FA]/85 hover:text-[#9A742B] dark:hover:text-[#E5C987] transition-colors tabular-nums"
              >
                +91 90087 42316
              </a>
            </div>

            <div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_SNAPPY}
                onClick={onToggleTheme}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#0B1D33] dark:text-[#FFFFFF] border border-[#0B1D33]/15 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#102B49] rounded-lg hover:border-[#C9A45C] hover:text-[#102B49] dark:hover:text-[#E5C987] transition-colors shadow-xs"
              >
                {isDark ? <Sun className="w-3.5 h-3.5 text-[#E5C987]" /> : <Moon className="w-3.5 h-3.5 text-[#0B1D33]" />}
                <span>{isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
              </motion.button>
            </div>
          </StaggerItem>

          {/* India Practice */}
          <StaggerItem className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold text-[#0B1D33] dark:text-[#FFFFFF] mb-4">
              India Practice
            </h3>
            <ul className="space-y-2.5 text-xs text-[#263445]/85 dark:text-[#F5F7FA]/70">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCountry('india')}
                  className="hover:text-[#C9A45C] dark:hover:text-[#E5C987] hover:translate-x-1 transition-all duration-150 text-left"
                >
                  India Company Setup
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('services')}
                  className="hover:text-[#C9A45C] dark:hover:text-[#E5C987] hover:translate-x-1 transition-all duration-150 text-left"
                >
                  GST &amp; Direct Tax
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('services')}
                  className="hover:text-[#C9A45C] dark:hover:text-[#E5C987] hover:translate-x-1 transition-all duration-150 text-left"
                >
                  Audit &amp; Assurance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('services')}
                  className="hover:text-[#C9A45C] dark:hover:text-[#E5C987] hover:translate-x-1 transition-all duration-150 text-left"
                >
                  MCA &amp; ROC Filings
                </button>
              </li>
            </ul>
          </StaggerItem>

          {/* Global Markets */}
          <StaggerItem className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-[#0B1D33] dark:text-[#FFFFFF] mb-4">
              Flagship Global Desks
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-[#263445]/85 dark:text-[#F5F7FA]/70">
              {FEATURED_GLOBAL_LINKS.map((item) => (
                <a
                  key={item.slug}
                  href={`/jurisdictions/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCountry(item.slug);
                  }}
                  className="inline-flex items-center gap-1 hover:text-[#C9A45C] dark:hover:text-[#E5C987] hover:translate-x-1 transition-all duration-150"
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </StaggerItem>

          {/* Navigation */}
          <StaggerItem className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold text-[#0B1D33] dark:text-[#FFFFFF] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-xs text-[#263445]/85 dark:text-[#F5F7FA]/70">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('global')}
                  className="hover:text-[#C9A45C] dark:hover:text-[#E5C987] hover:translate-x-1 transition-all duration-150 text-left"
                >
                  All 6 Global Regions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('global-map')}
                  className="hover:text-[#C9A45C] dark:hover:text-[#E5C987] hover:translate-x-1 transition-all duration-150 text-left"
                >
                  Interactive Global Globe
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('about')}
                  className="hover:text-[#C9A45C] dark:hover:text-[#E5C987] hover:translate-x-1 transition-all duration-150 text-left"
                >
                  About BSG
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('contact')}
                  className="group inline-flex items-center gap-1 hover:text-[#C9A45C] dark:hover:text-[#E5C987] hover:translate-x-1 transition-all duration-150 text-left"
                >
                  <span>Contact Offices</span>
                  <ArrowUpRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </button>
              </li>
            </ul>
          </StaggerItem>
        </StaggerContainer>

        <Reveal delay={0.12}>
          <div className="mt-10 pt-6 border-t border-[#0B1D33]/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#263445]/75 dark:text-[#F5F7FA]/65">
            <span>
              © {new Date().getFullYear()} BizSetupGlobal (BSG), Chartered Accountants. All rights reserved.
            </span>
            <span>18 Global Markets · Incorporation · Tax · Audit · Compliance</span>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
