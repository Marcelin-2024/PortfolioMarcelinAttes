import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  AudienceProfile,
  BookingMotifId,
  SERVICES,
  ServiceItem,
} from '../data/content';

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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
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
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
        {SERVICES.map((service) => (
          <article
            key={service.id}
            id={service.anchorId}
            className="h-full bg-light-surface-container-lowest border border-black/8 rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary/60 transition-colors duration-150 shadow-xs"
          >
            <div className="flex flex-col gap-gutter-sm">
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

            <div className="pt-gutter-sm border-t border-light-outline-variant/80 flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant truncate">
                {service.deliverableLabel}
              </span>
              <button
                type="button"
                onClick={() => onSelectService(service)}
                aria-label={`Voir la fiche détaillée : ${service.title}`}
                className="w-8 h-8 rounded-full bg-light-surface-container-low hover:bg-light-primary hover:text-light-on-primary text-light-primary inline-flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}

        {/* 6th Grid Card: Specific Need CTA */}
        <div className="h-full bg-light-primary text-light-on-primary rounded-2xl p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-xs">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-light-on-primary-container">
              Besoin spécifique ?
            </span>
            <h3 className="font-headline text-headline-md text-light-on-primary text-balance">
              Construisons la réponse adaptée à votre contexte.
            </h3>
            <p className="font-body text-body-sm text-light-on-primary-container text-pretty">
              {selectedAudience === 'b2b'
                ? 'Audit sur site ou à distance, cadrage de plateforme métier et formation intra-entreprise.'
                : 'Cadrage de MVP, apprentissage accéléré et mentorat individuel orienté résultats.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenBooking(selectedAudience === 'b2b' ? 'cadrage' : 'mentorat')
            }
            className="inline-flex items-center justify-between gap-3 bg-light-surface-container-lowest text-light-primary font-body text-xs font-semibold pl-5 pr-2 py-2 rounded-full hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            <span>Discuter d’un projet</span>
            <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
