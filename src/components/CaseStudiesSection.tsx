import React, { useState } from 'react';
import { ArrowRight, UserCheck } from 'lucide-react';
import { CASE_STUDIES, CaseStudyItem } from '../data/content';
import { LiquidGlassSurface, RevealOnScroll } from './LiquidGlass';

interface CaseStudiesSectionProps {
  onSelectCaseStudy: (study: CaseStudyItem) => void;
}

const PORTRAIT_EDITORIAL_SRC =
  '/assets/aistudio/Gemini_Generated_Image_6604591ee9f61a66_474dbc11.jpeg';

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
      className="relative lg-band border-y py-section-sm lg:py-section-lg overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <RevealOnScroll className="lg:col-span-6 flex flex-col gap-gutter-sm">
            <span className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-light-tertiary">
              Études de cas
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Des solutions concrètes, du prototype au produit déployé
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              Chaque projet présenté distingue clairement son niveau de maturité réel : solution opérationnelle, prototype fonctionnel ou projet en développement.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100} className="lg:col-span-6">
            <LiquidGlassSurface
              variant="elevated"
              specular={true}
              className="rounded-2xl p-4"
            >
              <div className="relative z-10 flex flex-col sm:flex-row items-center gap-5">
                {!imageError ? (
                  <img
                    src={PORTRAIT_EDITORIAL_SRC}
                    alt="Marcelin Attes — Direction produit et conception UX/UI"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full sm:w-36 h-52 sm:h-44 object-cover object-top rounded-xl shrink-0 shadow-xs"
                  />
                ) : (
                  <div className="w-full sm:w-36 h-44 rounded-xl bg-light-surface-container-low flex items-center justify-center shrink-0">
                    <UserCheck
                      className="w-8 h-8 text-light-primary"
                      aria-hidden="true"
                    />
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-light-tertiary">
                    Direction Produit &amp; Ingénierie
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Marcelin Attes · Conception de bout en bout
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    De la recherche utilisateur au déploiement sur Android, iOS et Web, chaque réalisation est pensée pour l’adoption réelle sur le terrain.
                  </p>
                  <span className="font-label text-label-md text-light-on-surface-variant pt-1">
                    UX/UI · Mobile · Web · IA
                  </span>
                </div>
              </div>
            </LiquidGlassSurface>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md lg:gap-gutter-lg items-stretch">
          {CASE_STUDIES.map((study, index) => (
            <RevealOnScroll
              key={study.id}
              delayMs={index * 70}
              className="h-full"
            >
              <LiquidGlassSurface
                as="article"
                variant="interactive"
                tilt={true}
                specular={true}
                className="h-full rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md group"
              >
                <div className="relative z-10 flex flex-col gap-gutter-sm">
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
                    <div className="rounded-xl overflow-hidden border lg-divider bg-light-surface-container-low">
                      <img
                        src={study.mockupImage}
                        alt={study.mockupAlt ?? `Maquette ${study.title}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-44 object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                  )}

                  <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                    {study.summary}
                  </p>
                </div>

                <footer className="relative z-10 pt-gutter-sm border-t lg-divider flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-light-on-surface-variant truncate">
                    {study.tags}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(study)}
                    className="inline-flex items-center gap-2 font-body text-xs font-semibold text-light-primary hover:underline underline-offset-4 shrink-0 whitespace-nowrap cursor-pointer"
                  >
                    <span>Étude de cas</span>
                    <span className="w-8 h-8 rounded-full lg-clear text-light-primary group-hover:bg-light-primary group-hover:text-light-on-primary inline-flex items-center justify-center transition-all duration-200">
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </footer>
              </LiquidGlassSurface>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
