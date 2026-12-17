import React, { useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import {
  AudienceProfile,
  BookingMotifId,
  SERVICES,
  ServiceItem,
} from '../data/content';
import { LiquidGlassSurface, MagneticButton } from './LiquidGlass';

interface ServiceDetailModalProps {
  isOpen: boolean;
  service: ServiceItem | null;
  showAllCatalog: boolean;
  selectedAudience: AudienceProfile;
  onClose: () => void;
  onSelectService: (service: ServiceItem) => void;
  onBookService: (motif: BookingMotifId) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  isOpen,
  service,
  showAllCatalog,
  selectedAudience,
  onClose,
  onSelectService,
  onBookService,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        showAllCatalog
          ? 'Catalogue complet des services'
          : service?.title ?? 'Détail du service'
      }
      className="fixed inset-0 z-50 flex items-center justify-center p-4 lg-modal-backdrop backdrop-blur-md"
      onClick={onClose}
    >
      <LiquidGlassSurface
        variant="elevated"
        specular={true}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[24px] flex flex-col lg-animate-in"
      >
        <div
          className="relative z-10 flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="sticky top-0 lg-modal-chrome backdrop-blur-md border-b px-6 py-4 flex items-center justify-between gap-4 z-10">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-md text-light-tertiary">
                {showAllCatalog
                  ? 'Fiches Services · Offres B2B & B2C'
                  : `${service?.number}. ${service?.category}`}
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {showAllCatalog
                  ? 'Cinq domaines d’intervention'
                  : service?.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fenêtre"
              className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full lg-clear lg-nav-hover text-light-on-surface transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 flex flex-col gap-6">
            {showAllCatalog ? (
              <div className="flex flex-col gap-3.5">
                {SERVICES.map((item) => (
                  <div
                    key={item.id}
                    className="lg-interactive rounded-2xl p-4 flex flex-col gap-2.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-label text-label-md text-light-tertiary">
                        {item.number}. {item.category} · {item.typicalDuration}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectService(item)}
                        className="font-body text-label-lg text-light-primary hover:underline underline-offset-4 cursor-pointer"
                      >
                        Ouvrir la fiche →
                      </button>
                    </div>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {item.fullDescription}
                    </p>
                    <p className="font-label text-label-md text-light-on-surface-variant">
                      {item.deliverableLabel}
                    </p>
                  </div>
                ))}
              </div>
            ) : service ? (
              <>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {service.fullDescription}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div
                    className={`p-4 rounded-xl transition-colors ${
                      selectedAudience === 'b2b' ? 'lg-active' : 'lg-clear'
                    }`}
                  >
                    <span className="font-label text-label-md text-light-primary font-semibold">
                      Approche Organisations · B2B
                    </span>
                    <p className="mt-1.5 font-body text-body-sm text-light-on-surface-variant">
                      {service.b2bFocus}
                    </p>
                  </div>

                  <div
                    className={`p-4 rounded-xl transition-colors ${
                      selectedAudience === 'b2c' ? 'lg-active' : 'lg-clear'
                    }`}
                  >
                    <span className="font-label text-label-md text-light-primary font-semibold">
                      Approche Entrepreneurs · B2C
                    </span>
                    <p className="mt-1.5 font-body text-body-sm text-light-on-surface-variant">
                      {service.b2cFocus}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t lg-divider pt-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-title text-title-md text-light-on-surface">
                      Livrables inclus
                    </h3>
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      Durée indicative : {service.typicalDuration}
                    </span>
                  </div>

                  <ul className="flex flex-col gap-2">
                    {service.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-2.5 font-body text-body-md text-light-on-surface-variant"
                      >
                        <Check
                          className="w-4 h-4 text-light-primary shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : null}
          </div>

          {/* Modal Footer */}
          <div className="border-t px-6 py-4 lg-modal-chrome backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="font-body text-label-lg text-light-on-surface-variant hover:text-light-on-surface px-3 py-2 cursor-pointer"
            >
              Fermer
            </button>

            <MagneticButton
              type="button"
              onClick={() =>
                onBookService(service ? service.recommendedMotif : 'consultation')
              }
              className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary font-body text-label-lg px-5 py-2.5 rounded-full hover:bg-light-primary-container cursor-pointer shadow-sm"
            >
              <span>Planifier cette prestation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </LiquidGlassSurface>
    </div>
  );
};
