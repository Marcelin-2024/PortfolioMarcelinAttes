import React, { useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import { BookingMotifId, CaseStudyItem } from '../data/content';

interface CaseStudyModalProps {
  study: CaseStudyItem | null;
  onClose: () => void;
  onBookSimilar: (motif: BookingMotifId) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  study,
  onClose,
  onBookSimilar,
}) => {
  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Étude de cas : ${study.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-light-surface-container-lowest border-b border-light-outline-variant px-6 py-4 flex items-center justify-between gap-4 z-10">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-md text-light-on-surface-variant">
              {study.domain} · Statut : {study.status}
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {study.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l’étude de cas"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-6">
          {study.mockupImage && (
            <figure className="rounded-xl overflow-hidden border border-black/8 bg-light-surface-container-low">
              <img
                src={study.mockupImage}
                alt={study.mockupAlt ?? `Maquette ${study.title}`}
                referrerPolicy="no-referrer"
                className="w-full max-h-80 object-cover object-center"
              />
            </figure>
          )}

          <p className="font-body text-body-lg text-light-on-surface text-pretty">
            {study.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex flex-col gap-1.5">
              <h3 className="font-label text-label-md text-light-tertiary">
                Contexte
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {study.context}
              </p>
            </div>

            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex flex-col gap-1.5">
              <h3 className="font-label text-label-md text-light-tertiary">
                Enjeu produit
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {study.challenge}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-title-md text-light-on-surface">
              Approche &amp; Solution
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {study.solution}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-light-outline-variant">
            <div className="flex flex-col gap-2.5">
              <h4 className="font-label text-label-md text-light-on-surface">
                Architecture &amp; Périmètre
              </h4>
              <ul className="flex flex-col gap-2">
                {study.architecture.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 font-body text-body-sm text-light-on-surface-variant"
                  >
                    <span
                      aria-hidden="true"
                      className="text-light-primary font-label"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5">
              <h4 className="font-label text-label-md text-light-on-surface">
                Avancement &amp; Apports
              </h4>
              <ul className="flex flex-col gap-2">
                {study.outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 font-body text-body-sm text-light-on-surface-variant"
                  >
                    <Check
                      className="w-4 h-4 text-light-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-light-outline-variant px-6 py-4 bg-light-surface-container-low flex flex-wrap items-center justify-between gap-3">
          <span className="font-label text-label-md text-light-on-surface-variant">
            {study.tags}
          </span>

          <button
            type="button"
            onClick={() => onBookSimilar('cadrage')}
            className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary font-body text-label-lg px-5 py-2.5 rounded hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <span>Discuter d’un projet similaire</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
