import React from 'react';
import { Briefcase, User, ArrowRight } from 'lucide-react';
import {
  AUDIENCE_PROFILES,
  AudienceProfile,
  BookingMotifId,
} from '../data/content';
import {
  LiquidGlassSurface,
  MagneticButton,
  RevealOnScroll,
} from './LiquidGlass';

interface AudienceSectionProps {
  selectedAudience: AudienceProfile;
  onSelectAudience: (profile: AudienceProfile) => void;
  onValidateNeed?: () => void;
  onOpenBooking: (motif?: BookingMotifId) => void;
}

export const AudienceSection: React.FC<AudienceSectionProps> = ({
  selectedAudience,
  onSelectAudience,
  onValidateNeed,
  onOpenBooking,
}) => {
  const activeProfile = AUDIENCE_PROFILES[selectedAudience];
  const profiles: AudienceProfile[] = ['b2b', 'b2c'];

  return (
    <section className="relative lg-band border-y py-section-sm overflow-hidden">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg">
        <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-lg">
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
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
          {profiles.map((profileKey) => {
            const profile = AUDIENCE_PROFILES[profileKey];
            const isActive = selectedAudience === profileKey;
            const Icon = profileKey === 'b2b' ? Briefcase : User;

            return (
              <LiquidGlassSurface
                key={profileKey}
                variant={isActive ? 'active' : 'interactive'}
                specular={true}
                className="rounded-2xl h-full"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectAudience(profileKey);
                    onValidateNeed?.();
                  }}
                  aria-pressed={isActive}
                  className="relative z-10 w-full h-full text-left p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-sm md:gap-gutter-md cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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
                      className={`w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isActive
                          ? 'bg-light-primary text-light-on-primary shadow-sm'
                          : 'lg-clear text-light-on-surface-variant'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                    {profile.desktopDesc}
                  </p>

                  <div className="pt-gutter-sm border-t lg-divider w-full flex items-center justify-between">
                    <span className="font-body text-label-lg text-light-primary">
                      {profile.exploreLabel}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 text-light-primary shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </LiquidGlassSurface>
            );
          })}
        </div>

        {/* Contextual Banner in Elevated Liquid Glass */}
        <LiquidGlassSurface
          variant="elevated"
          className="rounded-2xl px-gutter-md md:px-gutter-lg py-gutter-md"
        >
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <p className="font-body text-body-sm md:text-body-md text-light-on-surface text-pretty">
              <strong className="font-semibold text-light-primary">
                {activeProfile.bannerLead}
              </strong>{' '}
              {activeProfile.bannerBody}
            </p>
            <MagneticButton
              type="button"
              onClick={() => {
                onValidateNeed?.();
                onOpenBooking(activeProfile.defaultMotif);
              }}
              className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary font-body text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-light-primary-container shrink-0 self-start sm:self-center whitespace-nowrap cursor-pointer shadow-sm"
            >
              <span>{activeProfile.bannerCta.replace(' →', '')}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </MagneticButton>
          </div>
        </LiquidGlassSurface>
      </div>
    </section>
  );
};
