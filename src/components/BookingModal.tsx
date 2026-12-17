import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Download,
} from 'lucide-react';
import {
  AudienceProfile,
  BOOKING_MOTIFS,
  BookingMotifId,
  TIME_SLOTS,
} from '../data/content';
import { SavedBooking } from './BookingSection';
import { LiquidGlassSurface, MagneticButton } from './LiquidGlass';

interface BookingModalProps {
  isOpen: boolean;
  initialProfile: AudienceProfile;
  initialMotif: BookingMotifId;
  existingBookings: SavedBooking[];
  onClose: () => void;
  onConfirmBooking: (booking: SavedBooking) => void;
  onDownloadIcs: (booking: SavedBooking) => void;
}

interface DayOption {
  iso: string;
  label: string;
  shortLabel: string;
}

function getUpcomingWeekdays(count: number): DayOption[] {
  const days: DayOption[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  const dayFormatter = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  const shortFormatter = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  while (days.length < count) {
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      const yyyy = cursor.getFullYear();
      const mm = String(cursor.getMonth() + 1).padStart(2, '0');
      const dd = String(cursor.getDate()).padStart(2, '0');
      const formatted = dayFormatter.format(cursor);
      const short = shortFormatter.format(cursor);
      days.push({
        iso: `${yyyy}-${mm}-${dd}`,
        label: formatted.charAt(0).toUpperCase() + formatted.slice(1),
        shortLabel: short.charAt(0).toUpperCase() + short.slice(1),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialProfile,
  initialMotif,
  existingBookings,
  onClose,
  onConfirmBooking,
  onDownloadIcs,
}) => {
  const upcomingDays = useMemo(() => getUpcomingWeekdays(6), []);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [profile, setProfile] = useState<AudienceProfile>(initialProfile);
  const [motifId, setMotifId] = useState<BookingMotifId>(initialMotif);
  const [selectedDateISO, setSelectedDateISO] = useState<string>(
    upcomingDays[0]?.iso ?? ''
  );
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<SavedBooking | null>(
    null
  );

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setProfile(initialProfile);
      setMotifId(initialMotif);
      setSelectedDateISO(upcomingDays[0]?.iso ?? '');
      setSelectedTimeSlot('');
      setErrorMsg('');
      setConfirmedBooking(null);
    }
  }, [isOpen, initialProfile, initialMotif, upcomingDays]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedMotif =
    BOOKING_MOTIFS.find((m) => m.id === motifId) ?? BOOKING_MOTIFS[0];
  const selectedDayObj =
    upcomingDays.find((d) => d.iso === selectedDateISO) ?? upcomingDays[0];

  const isSlotBooked = (dateISO: string, slot: string) =>
    existingBookings.some(
      (b) => b.dateISO === dateISO && b.timeSlot === slot
    );

  const handleStep2Next = () => {
    if (!selectedDateISO || !selectedTimeSlot) {
      setErrorMsg('Veuillez sélectionner une date et un créneau horaire.');
      return;
    }
    setErrorMsg('');
    setStep(3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (trimmedName.length < 2) {
      setErrorMsg('Veuillez saisir votre nom complet.');
      return;
    }
    if (!emailValid) {
      setErrorMsg('Veuillez saisir une adresse email valide.');
      return;
    }

    const newBooking: SavedBooking = {
      id: `MA-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      profile,
      motifId,
      motifLabel: selectedMotif.label,
      duration: selectedMotif.duration,
      dateISO: selectedDateISO,
      dateLabel: selectedDayObj?.label ?? selectedDateISO,
      timeSlot: selectedTimeSlot,
      fullName: trimmedName,
      email: trimmedEmail,
      organization: organization.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(newBooking);
    setConfirmedBooking(newBooking);
    setErrorMsg('');
    setStep(4);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Prendre rendez-vous avec Marcelin Attes"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 lg-modal-backdrop backdrop-blur-md"
      onClick={onClose}
    >
      <LiquidGlassSurface
        variant="elevated"
        specular={true}
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-[24px] flex flex-col lg-animate-in"
      >
        <div
          className="relative z-10 flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 lg-modal-chrome backdrop-blur-md border-b px-6 py-4 flex items-center justify-between gap-4 z-10">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                {step < 4
                  ? `Étape ${step} sur 3 · Sans création de compte`
                  : 'Réservation confirmée'}
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Prendre rendez-vous
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fenêtre de rendez-vous"
              className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full lg-clear lg-nav-hover text-light-on-surface transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 flex flex-col gap-5">
            {step === 1 && (
              <div className="flex flex-col gap-5 lg-animate-in">
                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-light-on-surface">
                    Votre profil
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setProfile('b2b')}
                      className={`p-3.5 rounded-xl text-left transition-all cursor-pointer ${
                        profile === 'b2b'
                          ? 'lg-active'
                          : 'lg-interactive'
                      }`}
                    >
                      <div className="font-label text-label-md text-light-primary font-semibold">
                        Organisation · B2B
                      </div>
                      <div className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                        Entreprise, PME, ONG, école
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setProfile('b2c')}
                      className={`p-3.5 rounded-xl text-left transition-all cursor-pointer ${
                        profile === 'b2c'
                          ? 'lg-active'
                          : 'lg-interactive'
                      }`}
                    >
                      <div className="font-label text-label-md text-light-primary font-semibold">
                        Particulier · B2C
                      </div>
                      <div className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                        Entrepreneur, étudiant, dev
                      </div>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-light-on-surface">
                    Motif de l’échange
                  </span>
                  <div className="flex flex-col gap-2.5">
                    {BOOKING_MOTIFS.map((motif) => {
                      const active = motifId === motif.id;
                      return (
                        <button
                          key={motif.id}
                          type="button"
                          onClick={() => setMotifId(motif.id)}
                          className={`p-3.5 rounded-xl text-left transition-all cursor-pointer flex flex-col gap-1 ${
                            active ? 'lg-active' : 'lg-interactive'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-title text-label-lg text-light-on-surface">
                              {motif.label}
                            </span>
                            <span className="font-label text-label-md text-light-tertiary tabular-nums">
                              {motif.duration}
                            </span>
                          </div>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {motif.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-5 lg-animate-in">
                <div className="lg-clear rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                  <span className="font-body text-body-sm text-light-on-surface">
                    <strong>{selectedMotif.label}</strong> ({selectedMotif.duration})
                  </span>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    {profile === 'b2b' ? 'B2B' : 'B2C'}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-light-on-surface flex items-center gap-1.5">
                    <Calendar
                      className="w-4 h-4 text-light-primary"
                      aria-hidden="true"
                    />
                    <span>Choisir une date</span>
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {upcomingDays.map((day) => {
                      const active = selectedDateISO === day.iso;
                      return (
                        <button
                          key={day.iso}
                          type="button"
                          onClick={() => {
                            setSelectedDateISO(day.iso);
                            setSelectedTimeSlot('');
                            setErrorMsg('');
                          }}
                          className={`px-3 py-2.5 rounded-xl font-body text-body-sm text-center transition-all cursor-pointer tabular-nums ${
                            active
                              ? 'bg-light-primary text-light-on-primary font-semibold shadow-sm'
                              : 'lg-interactive text-light-on-surface'
                          }`}
                        >
                          {day.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-light-on-surface flex items-center gap-1.5">
                    <Clock
                      className="w-4 h-4 text-light-primary"
                      aria-hidden="true"
                    />
                    <span>Créneau horaire (Heure d’Abidjan · GMT)</span>
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {TIME_SLOTS.map((slot) => {
                      const booked = isSlotBooked(selectedDateISO, slot);
                      const active = selectedTimeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={booked}
                          onClick={() => {
                            setSelectedTimeSlot(slot);
                            setErrorMsg('');
                          }}
                          className={`px-3 py-2.5 rounded-xl font-label text-label-lg text-center transition-all tabular-nums ${
                            booked
                              ? 'border lg-divider bg-light-surface-container/60 text-light-outline cursor-not-allowed line-through'
                              : active
                              ? 'bg-light-primary text-light-on-primary shadow-sm cursor-pointer'
                              : 'lg-interactive text-light-on-surface cursor-pointer'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="font-body text-body-sm text-light-error bg-light-error-container px-3 py-2 rounded-xl"
                  >
                    {errorMsg}
                  </p>
                )}
              </div>
            )}

            {step === 3 && (
              <form
                id="booking-form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 lg-animate-in"
              >
                <div className="lg-clear rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 font-body text-body-sm">
                  <span className="text-light-on-surface font-semibold">
                    {selectedMotif.label} · {selectedMotif.duration}
                  </span>
                  <span className="font-label text-label-md text-light-primary tabular-nums">
                    {selectedDayObj?.shortLabel} à {selectedTimeSlot} GMT
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface">
                      Nom complet *
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ex : Kouassi Jean-Marc"
                      className="lg-input rounded-xl px-3.5 py-2.5 font-body text-body-sm"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface">
                      Email professionnel ou personnel *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@exemple.com"
                      className="lg-input rounded-xl px-3.5 py-2.5 font-body text-body-sm"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface">
                      {profile === 'b2b'
                        ? 'Organisation / Entreprise'
                        : 'Projet ou activité'}
                    </span>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={
                        profile === 'b2b'
                          ? 'Nom de la structure'
                          : 'Nom du projet (optionnel)'
                      }
                      className="lg-input rounded-xl px-3.5 py-2.5 font-body text-body-sm"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface">
                      Téléphone / WhatsApp
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+225 01..."
                      className="lg-input rounded-xl px-3.5 py-2.5 font-body text-body-sm"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    Contexte et objectif de l’échange
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Décrivez brièvement votre besoin, vos délais ou vos questions..."
                    className="lg-input rounded-xl px-3.5 py-2.5 font-body text-body-sm resize-none"
                  />
                </label>

                {errorMsg && (
                  <p
                    role="alert"
                    className="font-body text-body-sm text-light-error bg-light-error-container px-3 py-2 rounded-xl"
                  >
                    {errorMsg}
                  </p>
                )}
              </form>
            )}

            {step === 4 && confirmedBooking && (
              <div className="flex flex-col gap-5 py-2 lg-animate-in">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-light-on-surface">
                      Votre créneau est réservé
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Merci {confirmedBooking.fullName}. Vous pouvez télécharger l’invitation calendrier ci-dessous pour l’ajouter directement à votre agenda.
                    </p>
                  </div>
                </div>

                <div className="lg-clear rounded-xl p-4 flex flex-col gap-2 font-body text-body-sm">
                  <div className="flex justify-between gap-2">
                    <span className="text-light-on-surface-variant">
                      Référence
                    </span>
                    <span className="font-label font-semibold text-light-on-surface tabular-nums">
                      {confirmedBooking.id}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-light-on-surface-variant">Motif</span>
                    <span className="text-light-on-surface font-medium">
                      {confirmedBooking.motifLabel} ({confirmedBooking.duration})
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-light-on-surface-variant">
                      Date &amp; Heure
                    </span>
                    <span className="font-label text-light-primary font-semibold tabular-nums">
                      {confirmedBooking.dateLabel} · {confirmedBooking.timeSlot}{' '}
                      GMT
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-light-on-surface-variant">Email</span>
                    <span className="text-light-on-surface">
                      {confirmedBooking.email}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onDownloadIcs(confirmedBooking)}
                  className="w-full inline-flex items-center justify-center gap-2 border border-light-primary text-light-primary lg-clear lg-nav-hover font-body text-label-lg px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Télécharger l’invitation calendrier (.ics)</span>
                </button>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="border-t px-6 py-4 lg-modal-chrome backdrop-blur-md flex items-center justify-between gap-3">
            {step === 1 && (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  className="font-body text-label-lg text-light-on-surface-variant hover:text-light-on-surface px-3 py-2 cursor-pointer"
                >
                  Annuler
                </button>
                <MagneticButton
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary font-body text-label-lg px-5 py-2.5 rounded-full hover:bg-light-primary-container cursor-pointer shadow-sm"
                >
                  <span>Choisir un créneau</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </MagneticButton>
              </>
            )}

            {step === 2 && (
              <>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-on-surface-variant hover:text-light-on-surface px-3 py-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Retour</span>
                </button>
                <MagneticButton
                  type="button"
                  onClick={handleStep2Next}
                  className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary font-body text-label-lg px-5 py-2.5 rounded-full hover:bg-light-primary-container cursor-pointer shadow-sm"
                >
                  <span>Continuer</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </MagneticButton>
              </>
            )}

            {step === 3 && (
              <>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-on-surface-variant hover:text-light-on-surface px-3 py-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Modifier l’horaire</span>
                </button>
                <MagneticButton
                  type="submit"
                  form="booking-form"
                  className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary font-body text-label-lg px-5 py-2.5 rounded-full hover:bg-light-primary-container cursor-pointer shadow-sm"
                >
                  <span>Confirmer le rendez-vous</span>
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                </MagneticButton>
              </>
            )}

            {step === 4 && (
              <MagneticButton
                type="button"
                onClick={onClose}
                className="ml-auto inline-flex items-center justify-center bg-light-primary text-light-on-primary font-body text-label-lg px-6 py-2.5 rounded-full hover:bg-light-primary-container cursor-pointer shadow-sm"
              >
                Terminer
              </MagneticButton>
            )}
          </div>
        </div>
      </LiquidGlassSurface>
    </div>
  );
};
