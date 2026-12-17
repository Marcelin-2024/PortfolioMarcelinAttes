/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  AudienceProfile,
  BookingMotifId,
  CaseStudyItem,
  ServiceItem,
} from './data/content';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AudienceSection } from './components/AudienceSection';
import { ServicesSection } from './components/ServicesSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { AboutMethodologySection } from './components/AboutMethodologySection';
import { BookingSection, SavedBooking } from './components/BookingSection';
import { Footer } from './components/Footer';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { CaseStudyModal } from './components/CaseStudyModal';
import { BookingModal } from './components/BookingModal';
import { useTheme } from './hooks/useTheme';

const STORAGE_KEY = 'marcelin_attes_bookings_v1';

function downloadCalendarIcs(booking: SavedBooking) {
  const [year, month, day] = booking.dateISO.split('-').map(Number);
  const [hour, minute] = booking.timeSlot.split(':').map(Number);
  const durationMinutes = booking.duration.includes('45') ? 45 : 30;

  const startUtc = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));
  const endUtc = new Date(startUtc.getTime() + durationMinutes * 60000);

  const fmt = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Marcelin Attes//Prise de rendez-vous//FR',
    'BEGIN:VEVENT',
    `UID:${booking.id}@marcelin-attes.com`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(startUtc)}`,
    `DTEND:${fmt(endUtc)}`,
    `SUMMARY:${booking.motifLabel} — Marcelin Attes`,
    `DESCRIPTION:Référence ${booking.id} | Profil : ${
      booking.profile === 'b2b' ? 'Organisation (B2B)' : 'Particulier (B2C)'
    }${booking.notes ? ` | Notes : ${booking.notes.replace(/\n/g, ' ')}` : ''}`,
    'LOCATION:Visioconférence / Abidjan',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rendez-vous-${booking.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedAudience, setSelectedAudience] =
    useState<AudienceProfile>('b2b');
  const [hasSelectedNeed, setHasSelectedNeed] = useState(false);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [showAllServicesCatalog, setShowAllServicesCatalog] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudyItem | null>(
    null
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingMotif, setBookingMotif] =
    useState<BookingMotifId>('consultation');
  const [bookings, setBookings] = useState<SavedBooking[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setBookings(parsed);
        }
      }
    } catch {
      // Ignore storage parsing issues
    }
  }, []);

  const handleOpenBooking = (motif?: BookingMotifId) => {
    setBookingMotif(
      motif ?? (selectedAudience === 'b2b' ? 'cadrage' : 'mentorat')
    );
    setBookingOpen(true);
  };

  const handleConfirmBooking = (newBooking: SavedBooking) => {
    setBookings((prev) => {
      const updated = [newBooking, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage write issues
      }
      return updated;
    });
  };

  const latestBooking = bookings[0] ?? null;

  return (
    <div className="relative min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body transition-colors duration-200">
      <Header
        onOpenBooking={handleOpenBooking}
        theme={theme}
        onToggleTheme={toggleTheme}
        showFormation={!hasSelectedNeed}
      />

      <main className="flex-1">
        <HeroSection
          selectedAudience={selectedAudience}
          onSelectAudience={setSelectedAudience}
          onOpenBooking={handleOpenBooking}
          onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
          onOpenAllServices={() => {
            setActiveService(null);
            setShowAllServicesCatalog(true);
          }}
        />

        <AudienceSection
          selectedAudience={selectedAudience}
          onSelectAudience={(profile) => {
            setSelectedAudience(profile);
            setHasSelectedNeed(true);
          }}
          onValidateNeed={() => setHasSelectedNeed(true)}
          onOpenBooking={handleOpenBooking}
        />

        <ServicesSection
          selectedAudience={selectedAudience}
          onSelectService={(service) => {
            setShowAllServicesCatalog(false);
            setActiveService(service);
          }}
          onOpenAllServices={() => {
            setActiveService(null);
            setShowAllServicesCatalog(true);
          }}
          onOpenBooking={handleOpenBooking}
        />

        <CaseStudiesSection
          onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
        />

        <AboutMethodologySection />

        <BookingSection
          onOpenBooking={handleOpenBooking}
          latestBooking={latestBooking}
          onDownloadIcs={downloadCalendarIcs}
        />
      </main>

      <Footer onOpenBooking={handleOpenBooking} />

      <ServiceDetailModal
        isOpen={Boolean(activeService) || showAllServicesCatalog}
        service={activeService}
        showAllCatalog={showAllServicesCatalog}
        selectedAudience={selectedAudience}
        onClose={() => {
          setActiveService(null);
          setShowAllServicesCatalog(false);
        }}
        onSelectService={(service) => {
          setShowAllServicesCatalog(false);
          setActiveService(service);
        }}
        onBookService={(motif) => {
          setActiveService(null);
          setShowAllServicesCatalog(false);
          handleOpenBooking(motif);
        }}
      />

      <CaseStudyModal
        study={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onBookSimilar={(motif) => {
          setActiveCaseStudy(null);
          handleOpenBooking(motif);
        }}
      />

      <BookingModal
        isOpen={bookingOpen}
        initialProfile={selectedAudience}
        initialMotif={bookingMotif}
        existingBookings={bookings}
        onClose={() => setBookingOpen(false)}
        onConfirmBooking={handleConfirmBooking}
        onDownloadIcs={downloadCalendarIcs}
      />
    </div>
  );
}
