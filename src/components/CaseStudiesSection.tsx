import React, { useState } from 'react';
import { ArrowRight, Smartphone } from 'lucide-react';
import { CASE_STUDIES, CaseStudyItem } from '../data/content';

interface CaseStudiesSectionProps {
  onSelectCaseStudy: (study: CaseStudyItem) => void;
}

const CASE_STUDY_IMAGE_SRC =
  '/src/assets/images/case_study_editorial_1797517836294.jpg';

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  onSelectCaseStudy,
}) => {
  const [imageError, setImageError] = useState(false);

  const getStatusClass = (tone: CaseStudyItem['statusTone']) => {
    if (tone === 'primary') return 'text-light-primary font-semibold';
    if (tone === 'tertiary') return 'text-light-tertiary font-semibold';
    return 'text-light-on-surface-variant font-medium';
  };

  return (
    <section
      id="realisations"
      className="bg-light-surface-container-low/70 border-y border-black/6 py-section-sm lg:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
            <span className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-light-tertiary">
              Études de cas
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Des solutions concrètes, du prototype au produit déployé
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              Chaque projet présenté distingue clairement son niveau de maturité réel : solution opérationnelle, prototype fonctionnel ou projet en développement.
            </p>
          </div>

          <div className="lg:col-span-6">
            {!imageError ? (
              <img
                src={CASE_STUDY_IMAGE_SRC}
                alt="Aperçu éditorial d’interfaces mobiles et tablettes"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-48 md:h-56 object-cover rounded-2xl border border-black/8 shadow-xs"
              />
            ) : (
              <div className="w-full h-48 md:h-56 rounded-2xl border border-black/8 bg-light-surface-container-lowest flex flex-col items-center justify-center gap-2 p-6 text-center">
                <Smartphone
                  className="w-8 h-8 text-light-primary"
                  aria-hidden="true"
                />
                <span className="font-display text-headline-sm text-light-on-surface">
                  Interfaces Mobiles &amp; Web
                </span>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Design System · Prototypes · Production
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md lg:gap-gutter-lg items-stretch">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="h-full bg-light-surface-container-lowest border border-black/8 rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary/60 transition-colors duration-150 shadow-xs"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-label text-label-md">
                  <span className="text-light-on-surface-variant">
                    {study.domain}
                  </span>
                  <span className={getStatusClass(study.statusTone)}>
                    Statut : {study.status}
                  </span>
                </div>

                <h3 className="font-title text-title-md text-light-on-surface">
                  {study.title}
                </h3>

                {study.mockupImage && (
                  <div className="rounded-xl overflow-hidden border border-black/6 bg-light-surface-container-low">
                    <img
                      src={study.mockupImage}
                      alt={study.mockupAlt ?? `Maquette ${study.title}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-44 object-cover object-center"
                    />
                  </div>
                )}

                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                  {study.summary}
                </p>
              </div>

              <footer className="pt-gutter-sm border-t border-light-outline-variant/80 flex items-center justify-between gap-2">
                <span className="font-label text-label-md text-light-on-surface-variant truncate">
                  {study.tags}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectCaseStudy(study)}
                  className="inline-flex items-center gap-2 font-body text-xs font-semibold text-light-primary hover:underline underline-offset-4 shrink-0 whitespace-nowrap cursor-pointer"
                >
                  <span>Étude de cas</span>
                  <span className="w-7 h-7 rounded-full bg-light-surface-container-low text-light-primary inline-flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
