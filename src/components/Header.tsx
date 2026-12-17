import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BookingMotifId } from '../data/content';

interface HeaderProps {
  onOpenBooking: (motif?: BookingMotifId) => void;
}

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil', isHome: true },
  { href: '#services', label: 'Services', isHome: false },
  { href: '#realisations', label: 'Réalisations', isHome: false },
  { href: '#formation', label: 'Formation', isHome: false },
  { href: '#apropos', label: 'À propos', isHome: false },
  { href: '#contact', label: 'Contact', isHome: false },
];

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface/90 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-3 md:py-3.5 flex items-center justify-between gap-8">
        {/* Zone 1: Monogram + Brand Wordmark */}
        <a
          href="#accueil"
          className="inline-flex items-center gap-2.5 text-light-on-surface whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
        >
          <span className="font-display text-2xl font-bold tracking-tight text-light-primary leading-none">
            MA
          </span>
          <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-light-on-surface">
            Marcelin Attes
          </span>
        </a>

        {/* Zone 2: Floating pill navigation bar (matching Pinterest reference UI) */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-1 bg-light-surface-container-lowest/90 border border-black/6 rounded-full p-1 shadow-xs"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-body text-xs font-medium px-4 py-2 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                link.isHome
                  ? 'bg-light-primary text-light-on-primary font-semibold'
                  : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low/70'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action button with circular arrow badge + mobile hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking('consultation')}
            className="hidden md:inline-flex items-center gap-3 bg-light-primary text-light-on-primary font-body text-xs font-semibold pl-5 pr-1.5 py-1.5 rounded-full hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            <span>Prendre rendez-vous</span>
            <span className="w-7 h-7 rounded-full bg-light-surface-container-lowest text-light-primary inline-flex items-center justify-center shrink-0">
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 rounded-full border border-black/10 bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-page-margin py-gutter-md flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="font-body text-label-lg text-light-on-surface hover:text-light-primary py-2.5 border-b border-light-outline-variant/60 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking('consultation');
            }}
            className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary font-body text-label-lg px-gutter-lg py-3 rounded-full hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
          >
            <span>Prendre rendez-vous</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </nav>
      )}
    </header>
  );
};
