import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { BookingMotifId } from '../data/content';

export interface SavedBooking {
  id: string;
  profile: 'b2b' | 'b2c';
  motifId: BookingMotifId;
  motifLabel: string;
  duration: string;
  dateISO: string;
  dateLabel: string;
  timeSlot: string;
  fullName: string;
  email: string;
  organization: string;
  phone: string;
  notes: string;
  createdAt: string;
}

interface BookingSectionProps {
  onOpenBooking: (motif?: BookingMotifId) => void;
  latestBooking: SavedBooking | null;
  onDownloadIcs: (booking: SavedBooking) => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  onOpenBooking,
  latestBooking,
  onDownloadIcs,
}) => {
  return (
    <section
      id="rendez-vous"
      className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl pb-section-sm lg:pb-section-lg"
    >
      <div className="bg-light-primary text-light-on-primary rounded-2xl md:rounded-[28px] p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg lg:gap-gutter-xl shadow-sm">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-light-on-primary-container">
            Prise de rendez-vous
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-primary text-balance">
            Un projet digital, une formation ou un besoin de cadrage ?
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-primary-container text-pretty">
            Choisissez votre motif (consultation initiale, cadrage produit, formation ou mentorat) et réservez un créneau en quelques étapes, sans création de compte.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking('consultation')}
            className="w-full lg:w-auto inline-flex items-center justify-between gap-3 bg-light-surface-container-lowest text-light-primary font-body text-xs md:text-sm font-semibold pl-6 pr-2 py-2 rounded-full hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            <span>Prendre rendez-vous</span>
            <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>
          <span className="font-label text-label-md text-light-on-primary-container text-center">
            Export calendrier (.ics) immédiat
          </span>
        </div>
      </div>

      {latestBooking && (
        <div className="mt-gutter-md bg-light-surface-container-lowest border border-black/8 rounded-2xl p-gutter-md md:px-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md shadow-xs">
          <div className="flex items-start sm:items-center gap-3">
            <CheckCircle2
              className="w-5 h-5 text-light-primary shrink-0 mt-0.5 sm:mt-0"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-0.5">
              <span className="font-body text-label-lg text-light-on-surface">
                Rendez-vous enregistré : {latestBooking.motifLabel} (
                {latestBooking.duration})
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                {latestBooking.dateLabel} à {latestBooking.timeSlot} GMT · Réf.{' '}
                {latestBooking.id}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onDownloadIcs(latestBooking)}
              className="font-body text-label-lg text-light-primary hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Ajouter au calendrier (.ics)
            </button>
            <button
              type="button"
              onClick={() => onOpenBooking('consultation')}
              className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary whitespace-nowrap cursor-pointer"
            >
              Nouveau créneau
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
