import React, { useState } from 'react';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { BookingMotifId } from '../data/content';
import { useScrollMetrics } from '../hooks/useLiquidMotion';
import { ThemeMode } from '../hooks/useTheme';
import { LiquidGlassSurface, MagneticButton } from './LiquidGlass';

interface HeaderProps {
  onOpenBooking: (motif?: BookingMotifId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  showFormation: boolean;
}

const SECTION_IDS = ['accueil', 'services', 'realisations', 'apropos', 'contact'];

const NAV_LINKS = [
  { href: '#accueil', sectionId: 'accueil', targetId: 'accueil', label: 'Accueil' },
  { href: '#services', sectionId: 'services', targetId: 'services', label: 'Services' },
  {
    href: '#realisations',
    sectionId: 'realisations',
    targetId: 'realisations',
    label: 'Réalisations',
  },
  {
    href: '#formation',
    sectionId: 'services',
    targetId: 'formation',
    label: 'Formation',
  },
  { href: '#apropos', sectionId: 'apropos', targetId: 'apropos', label: 'À propos' },
  { href: '#contact', sectionId: 'contact', targetId: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  theme,
  onToggleTheme,
  showFormation,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrolled, activeSection, setActiveSection } =
    useScrollMetrics(SECTION_IDS);

  const visibleNavLinks = showFormation
    ? NAV_LINKS
    : NAV_LINKS.filter((link) => link.targetId !== 'formation');

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(sectionId);

    if (targetId === 'accueil') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isDark = theme === 'dark';

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? 'lg-header-scrolled backdrop-blur-xl'
          : 'lg-header-top backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-2.5 md:py-3 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Monogram + Brand Wordmark */}
        <a
          href="#accueil"
          onClick={(e) => handleNavClick(e, 'accueil', 'accueil')}
          className="inline-flex items-center gap-2.5 text-light-on-surface whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm group"
        >
          <span className="font-display text-2xl font-bold tracking-tight text-light-primary leading-none transition-transform duration-200 group-hover:scale-105">
            MA
          </span>
          <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-light-on-surface">
            Marcelin Attes
          </span>
        </a>

        {/* Zone 2: Floating Apple Liquid Glass Navigation Pill */}
        <LiquidGlassSurface
          variant={scrolled ? 'elevated' : 'clear'}
          specular={true}
          className="hidden lg:flex items-center gap-1 rounded-full p-1.5"
        >
          <nav
            aria-label="Navigation principale"
            className="relative z-10 flex items-center gap-1"
          >
            {visibleNavLinks.map((link) => {
              const isActive =
                link.targetId === 'formation'
                  ? false
                  : activeSection === link.sectionId;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) =>
                    handleNavClick(e, link.targetId, link.sectionId)
                  }
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-body text-xs font-medium px-4 py-2 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_12px_-2px_rgba(19,38,47,0.3)]'
                      : 'text-light-on-surface-variant hover:text-light-on-surface lg-nav-hover'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </LiquidGlassSurface>

        {/* Zone 3: Theme Toggle + Magnetic Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isDark ? 'Activer le mode clair' : 'Activer le mode sombre'
            }
            aria-pressed={isDark}
            title={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
            className="lg-regular lg-nav-hover inline-flex items-center justify-center min-w-[40px] min-h-[40px] w-10 h-10 rounded-full text-light-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-all duration-200 cursor-pointer active:scale-95"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-light-tertiary" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-light-primary" aria-hidden="true" />
            )}
          </button>

          <MagneticButton
            type="button"
            onClick={() => onOpenBooking('consultation')}
            className="hidden md:inline-flex items-center gap-3 bg-light-primary text-light-on-primary font-body text-xs font-semibold pl-5 pr-1.5 py-1.5 rounded-full hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0 cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_8px_20px_-6px_rgba(19,38,47,0.35)]"
          >
            <span>Prendre rendez-vous</span>
            <span className="w-7 h-7 rounded-full bg-light-surface-container-lowest text-light-primary inline-flex items-center justify-center shrink-0">
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="lg:hidden lg-regular lg-nav-hover inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 rounded-full text-light-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Liquid Glass Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          className="lg:hidden lg-elevated border-t lg-divider px-page-margin py-gutter-md flex flex-col gap-1 lg-animate-in"
        >
          {visibleNavLinks.map((link) => {
            const isActive =
              link.targetId === 'formation'
                ? false
                : activeSection === link.sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) =>
                  handleNavClick(e, link.targetId, link.sectionId)
                }
                aria-current={isActive ? 'page' : undefined}
                className={`font-body text-label-lg py-3 px-3 rounded-xl border-b lg-divider last:border-b-0 transition-colors ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary font-semibold'
                    : 'text-light-on-surface hover:text-light-primary lg-nav-hover'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking('consultation');
            }}
            className="mt-3 w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary font-body text-label-lg px-gutter-lg py-3 rounded-full hover:bg-light-primary-container transition-colors duration-150 cursor-pointer shadow-sm"
          >
            <span>Prendre rendez-vous</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </nav>
      )}
    </header>
  );
};
