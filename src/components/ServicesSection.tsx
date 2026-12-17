import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  AudienceProfile,
  BookingMotifId,
  SERVICES,
  ServiceItem,
} from '../data/content';
import {
  LiquidGlassSurface,
  MagneticButton,
  RevealOnScroll,
} from './LiquidGlass';

interface ServicesSectionProps {
  selectedAudience: AudienceProfile;
  onSelectService: (service: ServiceItem) => void;
  onOpenAllServices: () => void;
  onOpenBooking: (motif?: BookingMotifId) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedAudience,
  onSelectService,
  onOpenAllServices,
  onOpenBooking,
}) => {
  return (
    <section
      id="services"
      className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-section-sm lg:py-section-lg flex flex-col gap-gutter-lg lg:gap-gutter-xl"
    >
      <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b lg-divider pb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-light-tertiary">
            Offres commerciales ·{' '}
            {selectedAudience === 'b2b'
              ? 'Focus Organisations'
              : 'Focus Entrepreneurs & Particuliers'}
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Cinq domaines d’intervention complémentaires
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenAllServices}
          className="inline-flex items-center gap-2 font-body text-label-lg text-light-primary hover:underline underline-offset-4 shrink-0 self-start md:self-end whitespace-nowrap cursor-pointer"
        >
          <span>Voir toutes les fiches services</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
        {SERVICES.map((service, index) => (
          <RevealOnScroll
            key={service.id}
            delayMs={index * 60}
            className="h-full"
          >
            <LiquidGlassSurface
              as="article"
              id={service.anchorId}
              variant="interactive"
              specular={true}
              className="h-full rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md group"
            >
              <div className="relative z-10 flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-light-tertiary">
                  {service.number}. {service.category}
                </span>
                <h3 className="font-title text-title-md text-light-on-surface">
                  {service.title}
                </h3>
                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                  {service.shortDescription}
                </p>
              </div>

              <div className="relative z-10 pt-gutter-sm border-t lg-divider flex items-center justify-between gap-2">
                <span className="font-label text-label-md text-light-on-surface-variant truncate">
                  {service.deliverableLabel}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  aria-label={`Voir la fiche détaillée : ${service.title}`}
                  className="w-9 h-9 rounded-full lg-clear text-light-primary group-hover:bg-light-primary group-hover:text-light-on-primary inline-flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer active:scale-95"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </LiquidGlassSurface>
          </RevealOnScroll>
        ))}

        {/* 6th Grid Card: Clear Dark Liquid Glass CTA */}
        <RevealOnScroll delayMs={300} className="h-full">
          <LiquidGlassSurface
            variant="clear-dark"
            specular={true}
            className="h-full text-[var(--lg-on-dark-surface)] rounded-2xl p-gutter-lg flex flex-col justify-between gap-gutter-md"
          >
            <div className="relative z-10 flex flex-col gap-gutter-sm">
              <span className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--lg-on-dark-surface-muted)]">
                Besoin spécifique ?
              </span>
              <h3 className="font-headline text-headline-md text-[var(--lg-on-dark-surface)] text-balance">
                Construisons la réponse adaptée à votre contexte.
              </h3>
              <p className="font-body text-body-sm text-[var(--lg-on-dark-surface-muted)] text-pretty">
                {selectedAudience === 'b2b'
                  ? 'Audit sur site ou à distance, cadrage de plateforme métier et formation intra-entreprise.'
                  : 'Cadrage de MVP, apprentissage accéléré et mentorat individuel orienté résultats.'}
              </p>
            </div>
            <MagneticButton
              type="button"
              onClick={() =>
                onOpenBooking(selectedAudience === 'b2b' ? 'cadrage' : 'mentorat')
              }
              className="relative z-10 inline-flex items-center justify-between gap-3 lg-dark-cta-btn font-body text-xs font-semibold pl-5 pr-2 py-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap cursor-pointer shadow-sm"
            >
              <span>Discuter d’un projet</span>
              <span className="w-7 h-7 rounded-full bg-[#13262F] text-white inline-flex items-center justify-center shrink-0">
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </MagneticButton>
          </LiquidGlassSurface>
        </RevealOnScroll>
      </div>
    </section>
  );
};
