import React from 'react';
import { Briefcase, User, ArrowRight } from 'lucide-react';
import {
  AUDIENCE_PROFILES,
  AudienceProfile,
  BookingMotifId,
} from '../data/content';

interface AudienceSectionProps {
  selectedAudience: AudienceProfile;
  onSelectAudience: (profile: AudienceProfile) => void;
  onOpenBooking: (motif?: BookingMotifId) => void;
}

export const AudienceSection: React.FC<AudienceSectionProps> = ({
  selectedAudience,
  onSelectAudience,
  onOpenBooking,
}) => {
  const activeProfile = AUDIENCE_PROFILES[selectedAudience];
  const profiles: AudienceProfile[] = ['b2b', 'b2c'];

  return (
    <section className="bg-light-surface-container-low/70 border-y border-black/6 py-section-sm">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-light-tertiary">
              Orientation rapide
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Quel est votre besoin aujourd’hui ?
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            Sélectionnez votre profil pour identifier immédiatement les prestations et formats d’accompagnement adaptés.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
          {profiles.map((profileKey) => {
            const profile = AUDIENCE_PROFILES[profileKey];
            const isActive = selectedAudience === profileKey;
            const Icon = profileKey === 'b2b' ? Briefcase : User;

            return (
              <button
                key={profileKey}
                type="button"
                onClick={() => onSelectAudience(profileKey)}
                aria-pressed={isActive}
                className={`text-left h-full bg-light-surface-container-lowest rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-sm md:gap-gutter-md transition-all duration-150 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isActive
                    ? 'border-2 border-light-primary'
                    : 'border border-black/8 hover:border-light-primary/60'
                }`}
              >
                <div className="w-full flex items-start justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      className={`font-label text-label-md ${
                        isActive
                          ? 'text-light-tertiary font-semibold'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {profile.kicker}
                    </span>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {profile.title}
                    </h3>
                  </div>
                  <span
                    className={`w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface-variant'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>

                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                  {profile.desktopDesc}
                </p>

                <div className="pt-gutter-sm border-t border-light-outline-variant/80 w-full flex items-center justify-between">
                  <span className="font-body text-label-lg text-light-primary">
                    {profile.exploreLabel}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-light-primary shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Contextual Banner */}
        <div className="bg-light-surface-container-lowest border border-black/8 rounded-2xl px-gutter-md md:px-gutter-lg py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md shadow-xs">
          <p className="font-body text-body-sm md:text-body-md text-light-on-surface text-pretty">
            <strong className="font-semibold text-light-primary">
              {activeProfile.bannerLead}
            </strong>{' '}
            {activeProfile.bannerBody}
          </p>
          <button
            type="button"
            onClick={() => onOpenBooking(activeProfile.defaultMotif)}
            className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary font-body text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-light-primary-container transition-colors duration-150 shrink-0 self-start sm:self-center whitespace-nowrap cursor-pointer"
          >
            <span>{activeProfile.bannerCta.replace(' →', '')}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
