import React from 'react';
import { BookingMotifId, CONTACT_INFO } from '../data/content';

interface FooterProps {
  onOpenBooking: (motif?: BookingMotifId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer
      id="contact"
      className="bg-light-surface-container border-t border-light-outline-variant py-section-sm"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-sm">
          <span className="font-display text-headline-md text-light-on-surface">
            Marcelin Attes
          </span>
          <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant max-w-sm text-pretty">
            Consultant en transformation numérique, Product Builder, Designer UX/UI et Formateur Tech en Côte d’Ivoire.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md text-light-on-surface">
            Navigation
          </h3>
          <ul className="flex flex-col gap-gutter-xs">
            <li>
              <a
                href="#services"
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#realisations"
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150"
              >
                Réalisations
              </a>
            </li>
            <li>
              <a
                href="#formation"
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150"
              >
                Formation
              </a>
            </li>
            <li>
              <a
                href="#apropos"
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150"
              >
                À propos
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenBooking('consultation')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer text-left"
              >
                Prendre rendez-vous
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md text-light-on-surface">
            Contact &amp; Réseaux
          </h3>
          <ul className="flex flex-col gap-gutter-xs">
            <li className="font-body text-body-sm text-light-on-surface-variant">
              Email :{' '}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-light-primary hover:underline underline-offset-4"
              >
                {CONTACT_INFO.email}
              </a>
            </li>
            <li className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              WhatsApp :{' '}
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-light-primary hover:underline underline-offset-4"
              >
                {CONTACT_INFO.whatsappDisplay}
              </a>
            </li>
            <li className="font-body text-body-sm text-light-on-surface-variant">
              <a
                href={CONTACT_INFO.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-primary hover:underline underline-offset-4"
              >
                LinkedIn · Marcelin Attes
              </a>
            </li>
            <li className="font-body text-body-sm text-light-on-surface-variant">
              <a
                href={CONTACT_INFO.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-primary hover:underline underline-offset-4"
              >
                GitHub · Projets &amp; Code
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl mt-gutter-lg md:mt-gutter-xl pt-gutter-md border-t border-light-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <span className="font-label text-label-md text-light-on-surface-variant">
          © 2026 Marcelin Attes · Tous droits réservés
        </span>
        <span className="font-label text-label-md text-light-on-surface-variant">
          {CONTACT_INFO.location}
        </span>
      </div>
    </footer>
  );
};
