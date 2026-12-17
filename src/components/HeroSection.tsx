import React, { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Calendar,
  Compass,
  Layers,
  Play,
  Sparkles,
  User,
} from 'lucide-react';
import {
  AudienceProfile,
  BOOKING_MOTIFS,
  BookingMotifId,
  CASE_STUDIES,
  CaseStudyItem,
  SERVICES,
} from '../data/content';
import {
  usePrefersReducedMotion,
  useScrollMetrics,
  useSupportsFinePointer,
} from '../hooks/useLiquidMotion';
import {
  LiquidGlassSurface,
  MagneticButton,
  RevealOnScroll,
} from './LiquidGlass';

interface HeroSectionProps {
  selectedAudience: AudienceProfile;
  onSelectAudience: (profile: AudienceProfile) => void;
  onOpenBooking: (motif?: BookingMotifId) => void;
  onSelectCaseStudy: (study: CaseStudyItem) => void;
  onOpenAllServices: () => void;
}

const PORTRAIT_PRIMARY_SRC =
  '/assets/aistudio/Portrait_corporate_bleu_ardoise_et_bronze_31770762.png';
const PORTRAIT_SECONDARY_SRC =
  '/assets/aistudio/Gemini_Generated_Image_6604591ee9f61a66_474dbc11.jpeg';
const FEATURED_CASE_IMG =
  '/assets/aistudio/1792699679337_8d80072b.jfif';

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedAudience,
  onSelectAudience,
  onOpenBooking,
  onSelectCaseStudy,
  onOpenAllServices,
}) => {
  const [portraitError, setPortraitError] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState<string>(SERVICES[0].id);
  const [selectedMotif, setSelectedMotif] = useState<BookingMotifId>(
    selectedAudience === 'b2b' ? 'cadrage' : 'mentorat'
  );

  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useSupportsFinePointer();
  const { scrollY } = useScrollMetrics(['accueil']);

  const featuredStudy = CASE_STUDIES[0];
  const parallaxOffset =
    !reducedMotion && finePointer ? Math.min(26, scrollY * 0.05) : 0;

  const handleDomainChange = (domainId: string) => {
    setSelectedDomain(domainId);
    const match = SERVICES.find((s) => s.id === domainId);
    if (match) {
      setSelectedMotif(match.recommendedMotif);
    }
  };

  return (
    <section
      id="accueil"
      className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl pt-4 md:pt-6 pb-section-sm"
    >
      {/* Main Liquid Glass Hero Frame */}
      <div className="relative rounded-2xl md:rounded-[32px] overflow-hidden lg-hero-frame shadow-[0_24px_60px_-20px_rgba(19,38,47,0.14)]">
        {/* Ambient Layered Depth Orbs behind Glass Surfaces for Authentic Optical Refraction */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-16 w-[420px] h-[420px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(140,88,40,0.16) 0%, rgba(140,88,40,0) 70%)',
            transform: `translate3d(0, ${(parallaxOffset * 0.6).toFixed(1)}px, 0)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 -right-20 w-[460px] h-[460px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(19,38,47,0.16) 0%, rgba(19,38,47,0) 72%)',
            transform: `translate3d(0, ${(-parallaxOffset * 0.5).toFixed(1)}px, 0)`,
          }}
        />

        {/* Hero Split Grid */}
        <div className="relative z-10 px-6 sm:px-10 lg:px-12 pt-8 sm:pt-10 lg:pt-12 pb-16 md:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Editorial Headline & Magnetic CTAs */}
          <RevealOnScroll className="lg:col-span-7 flex flex-col gap-4 md:gap-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-body text-[11px] md:text-xs font-medium uppercase tracking-[0.2em] text-light-on-surface-variant">
              <span>Conseil — Produit — Design — Formation</span>
              <span aria-hidden="true">·</span>
              <span className="text-light-tertiary font-semibold">
                Abidjan, Côte d’Ivoire
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile sm:text-5xl lg:text-[60px] lg:leading-[1.06] tracking-tight text-light-on-surface text-balance">
              Transformation{' '}
              <span className="text-light-tertiary">numérique,</span> produits
              digitaux &amp; formation.
            </h1>

            <p className="font-body text-body-md md:text-[16px] leading-relaxed text-light-on-surface-variant max-w-xl text-pretty">
              J’accompagne les entreprises, les organisations et les
              entrepreneurs dans la conception de produits digitaux, la
              transformation numérique et le développement des compétences
              technologiques.
            </p>

            {/* Hero Action Row */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                type="button"
                onClick={() => onOpenBooking(selectedMotif)}
                className="inline-flex items-center gap-3 bg-light-primary text-light-on-primary font-body text-xs md:text-sm font-semibold px-6 py-3.5 rounded-full hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0 cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_12px_28px_-8px_rgba(19,38,47,0.38)]"
              >
                <span>Prendre rendez-vous</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </MagneticButton>

              <a
                href="#services"
                className="inline-flex items-center gap-2.5 text-light-on-surface font-body text-xs md:text-sm font-semibold pr-3 py-1.5 rounded-full hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 group"
              >
                <span className="w-10 h-10 rounded-full lg-regular inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <Play
                    className="w-3.5 h-3.5 text-light-primary fill-light-primary ml-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span>Découvrir mes services</span>
              </a>
            </div>
          </RevealOnScroll>

          {/* Right Column: Prominent Portrait inside Elevated Liquid Glass Frame */}
          <div
            className="lg:col-span-5 flex justify-center lg:justify-end"
            style={{
              transform: `translate3d(0, ${(-parallaxOffset * 0.45).toFixed(1)}px, 0)`,
              transition: 'transform 120ms linear',
            }}
          >
            <LiquidGlassSurface
              variant="elevated"
              tilt={true}
              className="w-full max-w-[340px] lg:max-w-[360px] rounded-[24px] overflow-hidden p-2"
            >
              <figure className="relative rounded-[18px] overflow-hidden bg-light-surface-container-lowest">
                {!portraitError ? (
                  <img
                    src={PORTRAIT_PRIMARY_SRC}
                    alt="Marcelin Attes — Consultant en transformation numérique, Product Builder et Formateur Tech"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full aspect-[4/5] object-cover object-top"
                  />
                ) : (
                  <div className="w-full aspect-[4/5] bg-light-surface-container-low flex flex-col items-center justify-center p-6 text-center">
                    <span className="font-display text-4xl text-light-primary font-semibold">
                      MA
                    </span>
                    <span className="font-body text-sm text-light-on-surface-variant mt-2">
                      Marcelin Attes
                    </span>
                  </div>
                )}

                <figcaption className="relative z-10 px-4 py-3 lg-clear border-t lg-divider flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="font-title text-sm font-semibold text-light-on-surface">
                      Marcelin Attes
                    </span>
                    <span className="font-body text-xs text-light-on-surface-variant">
                      Product Builder · UX/UI · Formateur Tech
                    </span>
                  </div>
                  <span className="font-label text-[11px] font-medium text-light-tertiary shrink-0">
                    B2B &amp; B2C
                  </span>
                </figcaption>
              </figure>
            </LiquidGlassSurface>
          </div>
        </div>

        {/* Floating Quick-Booking / Orientation Bar in Elevated Liquid Glass */}
        <div className="relative z-20 px-4 sm:px-8 lg:px-10 -mt-8 md:-mt-10">
          <LiquidGlassSurface
            variant="elevated"
            specular={true}
            className="rounded-2xl lg:rounded-full p-3 lg:p-2 lg:pl-6"
          >
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-center gap-3 lg:gap-0">
              {/* Segment 1: Profil (B2B / B2C) */}
              <div className="lg:col-span-3 flex items-center gap-3 px-2 py-1 lg:border-r lg-divider">
                {selectedAudience === 'b2b' ? (
                  <Briefcase
                    className="w-4 h-4 text-light-primary shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <User
                    className="w-4 h-4 text-light-primary shrink-0"
                    aria-hidden="true"
                  />
                )}
                <div className="flex flex-col min-w-0 flex-1">
                  <label
                    htmlFor="hero-profile-select"
                    className="font-body text-[11px] font-semibold text-light-on-surface"
                  >
                    Profil
                  </label>
                  <select
                    id="hero-profile-select"
                    value={selectedAudience}
                    onChange={(e) => {
                      const next = e.target.value as AudienceProfile;
                      onSelectAudience(next);
                      setSelectedMotif(next === 'b2b' ? 'cadrage' : 'mentorat');
                    }}
                    className="bg-transparent font-body text-xs text-light-on-surface-variant focus:outline-none cursor-pointer truncate pr-2"
                  >
                    <option
                      value="b2b"
                      className="bg-light-surface-container-lowest text-light-on-surface"
                    >
                      Organisation · B2B
                    </option>
                    <option
                      value="b2c"
                      className="bg-light-surface-container-lowest text-light-on-surface"
                    >
                      Entrepreneur / Particulier · B2C
                    </option>
                  </select>
                </div>
              </div>

              {/* Segment 2: Domaine */}
              <div className="lg:col-span-3 flex items-center gap-3 px-2 lg:px-4 py-1 lg:border-r lg-divider">
                <Layers
                  className="w-4 h-4 text-light-primary shrink-0"
                  aria-hidden="true"
                />
                <div className="flex flex-col min-w-0 flex-1">
                  <label
                    htmlFor="hero-domain-select"
                    className="font-body text-[11px] font-semibold text-light-on-surface"
                  >
                    Domaine
                  </label>
                  <select
                    id="hero-domain-select"
                    value={selectedDomain}
                    onChange={(e) => handleDomainChange(e.target.value)}
                    className="bg-transparent font-body text-xs text-light-on-surface-variant focus:outline-none cursor-pointer truncate pr-2"
                  >
                    {SERVICES.map((s) => (
                      <option
                        key={s.id}
                        value={s.id}
                        className="bg-light-surface-container-lowest text-light-on-surface"
                      >
                        {s.number}. {s.category} — {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Segment 3: Motif de rendez-vous */}
              <div className="lg:col-span-3 flex items-center gap-3 px-2 lg:px-4 py-1">
                <Calendar
                  className="w-4 h-4 text-light-primary shrink-0"
                  aria-hidden="true"
                />
                <div className="flex flex-col min-w-0 flex-1">
                  <label
                    htmlFor="hero-motif-select"
                    className="font-body text-[11px] font-semibold text-light-on-surface"
                  >
                    Format d’échange
                  </label>
                  <select
                    id="hero-motif-select"
                    value={selectedMotif}
                    onChange={(e) =>
                      setSelectedMotif(e.target.value as BookingMotifId)
                    }
                    className="bg-transparent font-body text-xs text-light-on-surface-variant focus:outline-none cursor-pointer truncate pr-2"
                  >
                    {BOOKING_MOTIFS.map((m) => (
                      <option
                        key={m.id}
                        value={m.id}
                        className="bg-light-surface-container-lowest text-light-on-surface"
                      >
                        {m.label} ({m.duration})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Segment 4: Magnetic CTA */}
              <div className="lg:col-span-3 flex justify-end">
                <MagneticButton
                  type="button"
                  onClick={() => onOpenBooking(selectedMotif)}
                  className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary font-body text-xs font-semibold px-5 py-3 rounded-xl lg:rounded-full hover:bg-light-primary-container whitespace-nowrap cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                >
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Planifier un créneau</span>
                </MagneticButton>
              </div>
            </div>
          </LiquidGlassSurface>
        </div>

        {/* Bottom 3-Card Liquid Glass Bento Strip */}
        <div className="relative z-10 px-4 sm:px-8 lg:px-10 pt-5 pb-6 md:pb-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Card 1: Featured Case Study Card (Gouasso) with Interactive 3D Tilt */}
          <LiquidGlassSurface
            variant="interactive"
            tilt={true}
            className="lg:col-span-4 rounded-2xl p-3.5 flex flex-col justify-between gap-3 group"
          >
            <div className="relative z-10 h-32 rounded-xl overflow-hidden bg-light-surface-container">
              <img
                src={featuredStudy.mockupImage ?? FEATURED_CASE_IMG}
                alt={featuredStudy.mockupAlt ?? 'Aperçu de la réalisation Gouasso'}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10"
              />
              <span className="absolute top-2.5 left-2.5 lg-clear text-light-on-surface font-body text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
                Réalisation à la une
              </span>
            </div>

            <div className="relative z-10 flex items-end justify-between gap-3 px-1">
              <div className="flex flex-col gap-0.5 min-w-0">
                <h2 className="font-title text-sm font-semibold text-light-on-surface truncate">
                  {featuredStudy.title}
                </h2>
                <span className="font-body text-xs text-light-tertiary font-medium">
                  {featuredStudy.domain} · {featuredStudy.status}
                </span>
                <p className="font-body text-xs text-light-on-surface-variant line-clamp-1 mt-0.5">
                  Soutien scolaire et suivi pédagogique structuré.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectCaseStudy(featuredStudy)}
                aria-label={`Ouvrir l’étude de cas ${featuredStudy.title}`}
                className="w-9 h-9 rounded-full lg-clear hover:bg-light-primary hover:text-light-on-primary text-light-on-surface inline-flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer active:scale-95"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </LiquidGlassSurface>

          {/* Card 2: Center Key Numbers & Marcelin Avatar Quote */}
          <LiquidGlassSurface
            variant="regular"
            specular={true}
            className="lg:col-span-5 rounded-2xl p-5 flex flex-col justify-between gap-5"
          >
            <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="flex flex-col gap-1">
                <Compass
                  className="w-4 h-4 text-light-primary mb-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-lg font-bold text-light-on-surface tabular-nums">
                  05
                </span>
                <span className="font-body text-[11px] leading-tight text-light-on-surface-variant">
                  Domaines d’expertise
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <Layers
                  className="w-4 h-4 text-light-primary mb-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-lg font-bold text-light-on-surface tabular-nums">
                  04
                </span>
                <span className="font-body text-[11px] leading-tight text-light-on-surface-variant">
                  Études de cas suivies
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <Briefcase
                  className="w-4 h-4 text-light-primary mb-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-lg font-bold text-light-on-surface">
                  B2B/C
                </span>
                <span className="font-body text-[11px] leading-tight text-light-on-surface-variant">
                  Formats sur mesure
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <Sparkles
                  className="w-4 h-4 text-light-primary mb-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-lg font-bold text-light-on-surface tabular-nums">
                  4 étapes
                </span>
                <span className="font-body text-[11px] leading-tight text-light-on-surface-variant">
                  Démarche orientée livraison
                </span>
              </div>
            </div>

            <div className="relative z-10 pt-3 border-t lg-divider flex items-center gap-3.5">
              <img
                src={PORTRAIT_SECONDARY_SRC}
                alt="Portrait de Marcelin Attes"
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full object-cover object-top border lg-divider shadow-xs shrink-0"
              />

              <p className="font-body text-xs text-light-on-surface-variant italic text-pretty">
                « Du diagnostic initial au produit déployé et approprié par vos équipes. »
                <span className="block not-italic font-semibold text-light-on-surface mt-0.5">
                  Marcelin Attes · Product Builder &amp; Formateur
                </span>
              </p>
            </div>
          </LiquidGlassSurface>

          {/* Card 3: Right Portrait Photo Card for Services Catalog */}
          <LiquidGlassSurface
            variant="clear-dark"
            tilt={true}
            className="lg:col-span-3 rounded-2xl overflow-hidden min-h-[188px]"
          >
            <button
              type="button"
              onClick={onOpenAllServices}
              className="relative w-full h-full min-h-[188px] text-left p-5 flex flex-col justify-between group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <img
                src={PORTRAIT_SECONDARY_SRC}
                alt="Marcelin Attes — Fiches services et accompagnement"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#13262F]/92 via-[#13262F]/40 to-transparent"
              />

              <span className="relative z-10 w-9 h-9 rounded-full bg-white/85 text-[#13262F] inline-flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>

              <div className="relative z-10 flex flex-col gap-0.5">
                <span className="font-display text-xl font-semibold text-white leading-tight">
                  Fiches Services.
                  <br />
                  Livrables Clairs.
                </span>
                <span className="font-body text-xs text-white/90 mt-1">
                  Consulter les 5 domaines d’intervention
                </span>
              </div>
            </button>
          </LiquidGlassSurface>
        </div>
      </div>
    </section>
  );
};
