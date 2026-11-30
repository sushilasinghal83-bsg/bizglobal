import { useState, useEffect } from 'react';
import { Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { FLAGSHIP_JURISDICTIONS } from '../data/jurisdictions';
import { EASE_LUX, SPRING_SNAPPY, ScrollProgressBar } from './MotionPrimitives';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeCountrySlug: string | null;
  onNavigateHome: (sectionId?: string) => void;
  onSelectCountry: (slug: string) => void;
}

export function Navbar({
  isDark,
  onToggleTheme,
  activeCountrySlug,
  onNavigateHome,
  onSelectCountry,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const scrolled = latest > 12;
    if (scrolled !== isScrolled) setIsScrolled(scrolled);
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activeCountrySlug]);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  const handleEnquire = () => {
    setMobileMenuOpen(false);
    if (activeCountrySlug) {
      const el =
        document.getElementById('country-contact') ||
        document.getElementById('india-enquiry');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    onNavigateHome('contact');
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: EASE_LUX }}
      className={`sticky top-0 z-50 h-16 bg-[#FFFFFF]/92 dark:bg-[#0B1D33]/92 backdrop-blur-xl border-b border-[#0B1D33]/10 dark:border-[#C9A45C]/20 transition-all duration-300 ${
        isScrolled ? 'shadow-[0_10px_30px_-14px_rgba(11,29,51,0.18)] dark:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single sleek geometric brand wordmark */}
        <motion.a
          href="/"
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.98 }}
          transition={SPRING_SNAPPY}
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateHome();
          }}
          className="font-display text-lg font-semibold tracking-tight text-[#0B1D33] dark:text-[#FFFFFF] hover:text-[#C9A45C] dark:hover:text-[#E5C987] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] rounded-md"
        >
          BSG BizSetupGlobal
        </motion.a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#263445] dark:text-[#F5F7FA]/85"
        >
          {[
            { label: 'Global Map', id: 'global-map', active: false },
            {
              label: 'Global Regions',
              id: 'global',
              active: Boolean(activeCountrySlug && activeCountrySlug !== 'india'),
            },
            {
              label: 'India Setup',
              id: 'india',
              active: activeCountrySlug === 'india',
            },
            { label: 'Services', id: 'services', active: false },
            { label: 'About', id: 'about', active: false },
          ].map((link) => (
            <motion.a
              key={link.id}
              href={`#${link.id}`}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_SNAPPY}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className={`group relative whitespace-nowrap shrink-0 py-1 transition-colors duration-150 ${
                link.active
                  ? 'text-[#0B1D33] dark:text-[#E5C987] font-semibold'
                  : 'hover:text-[#0B1D33] dark:hover:text-[#FFFFFF]'
              }`}
            >
              {link.label}
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#C9A45C] to-[#E5C987] transition-transform duration-200 origin-left ${
                  link.active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </motion.a>
          ))}
        </nav>

        {/* Zone 3: Animated Theme Toggle + Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            transition={SPRING_SNAPPY}
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#0B1D33]/12 dark:border-white/15 bg-[#F5F7FA] dark:bg-[#102B49] text-[#0B1D33] dark:text-[#E5C987] hover:border-[#C9A45C] hover:text-[#C9A45C] dark:hover:border-[#E5C987] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                  transition={{ duration: 0.2, ease: EASE_LUX }}
                >
                  <Sun className="w-4 h-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 90, scale: 0.6 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
                  transition={{ duration: 0.2, ease: EASE_LUX }}
                >
                  <Moon className="w-4 h-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            onClick={handleEnquire}
            className="group btn-gold-shimmer hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 text-[13px] font-semibold text-[#FFFFFF] bg-[#0B1D33] hover:bg-[#102B49] dark:text-[#0B1D33] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987] border border-[#0B1D33] dark:border-transparent rounded-lg transition-all duration-200 hover:shadow-[0_6px_20px_rgba(11,29,51,0.18)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-offset-[#0B1D33]"
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#E5C987] dark:text-[#0B1D33] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#0B1D33]/15 dark:border-white/15 bg-[#F5F7FA] dark:bg-[#102B49] text-[#0B1D33] dark:text-[#FFFFFF] hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.16 }}
                >
                  <X className="w-5 h-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.16 }}
                >
                  <Menu className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Live Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Crisp Frosted Mobile Drawer (Light-First with Dark Mode Pairing) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.985 }}
            transition={{ duration: 0.24, ease: EASE_LUX }}
            className="md:hidden absolute inset-x-0 top-16 bg-[#FFFFFF]/98 dark:bg-[#0B1D33]/98 backdrop-blur-2xl border-b border-[#0B1D33]/10 dark:border-[#C9A45C]/25 shadow-2xl max-h-[82vh] overflow-y-auto"
          >
            <div className="px-4 py-5 space-y-6">
              <div className="flex flex-col space-y-1">
                {[
                  { label: 'Interactive Global Map', id: 'global-map' },
                  { label: 'Global Regions (18 Countries)', id: 'global' },
                  { label: 'India Setup', id: 'india' },
                  { label: 'Services', id: 'services' },
                  { label: 'About BSG', id: 'about' },
                ].map((item, index) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.24, ease: EASE_LUX }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNavClick(item.id)}
                    className="w-full text-left px-3.5 py-3 text-base font-medium text-[#0B1D33] dark:text-[#FFFFFF] hover:text-[#C9A45C] dark:hover:text-[#E5C987] hover:bg-[#F5F7FA] dark:hover:bg-[#102B49] rounded-lg transition-colors"
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>

              <div className="pt-4 border-t border-[#0B1D33]/10 dark:border-white/10">
                <p className="px-3 mb-2.5 text-xs font-semibold text-[#C9A45C] dark:text-[#E5C987]">
                  Direct Flagship Guides
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {FLAGSHIP_JURISDICTIONS.map((country, idx) => (
                    <motion.button
                      key={country.slug}
                      type="button"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.14 + idx * 0.03, duration: 0.24, ease: EASE_LUX }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onSelectCountry(country.slug);
                      }}
                      className={`px-3 py-2.5 text-left text-sm rounded-lg border transition-colors ${
                        activeCountrySlug === country.slug
                          ? 'bg-[#E5C987]/25 border-[#C9A45C] text-[#0B1D33] dark:text-[#E5C987] font-semibold'
                          : 'border-[#0B1D33]/10 dark:border-white/10 bg-[#F5F7FA] dark:bg-[#102B49]/70 text-[#263445] dark:text-[#F5F7FA] hover:border-[#C9A45C] hover:text-[#0B1D33] dark:hover:text-[#FFFFFF]'
                      }`}
                    >
                      <span className="mr-1.5" aria-hidden="true">
                        {country.flag}
                      </span>
                      {country.name}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="pt-1">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleEnquire}
                  className="btn-gold-shimmer w-full py-3.5 px-4 text-sm font-semibold text-[#FFFFFF] bg-[#0B1D33] hover:bg-[#102B49] dark:text-[#0B1D33] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987] rounded-lg transition-all"
                >
                  Enquire Now
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
