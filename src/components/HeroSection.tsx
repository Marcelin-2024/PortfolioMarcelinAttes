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

interface HeroSectionProps {
  selectedAudience: AudienceProfile;
  onSelectAudience: (profile: AudienceProfile) => void;
  onOpenBooking: (motif?: BookingMotifId) => void;
  onSelectCaseStudy: (study: CaseStudyItem) => void;
  onOpenAllServices: () => void;
}

const HERO_BACKDROP_SRC =
  '/src/assets/images/hero_architectural_studio_1797518669598.jpg';
const FEATURED_CASE_IMG =
  '/assets/aistudio/1792699679337_8d80072b.jfif';
const METHOD_CARD_IMG =
  '/src/assets/images/hero_consulting_desk_1797517834548.jpg';

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedAudience,
  onSelectAudience,
  onOpenBooking,
  onSelectCaseStudy,
  onOpenAllServices,
}) => {
  const [backdropError, setBackdropError] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState<string>(SERVICES[0].id);
  const [selectedMotif, setSelectedMotif] = useState<BookingMotifId>(
    selectedAudience === 'b2b' ? 'cadrage' : 'mentorat'
  );

  const featuredStudy = CASE_STUDIES[0];

  const handleDomainChange = (domainId: string) => {
    setSelectedDomain(domainId);
    const match = SERVICES.find((s) => s.id === domainId);
    if (match) {
      setSelectedMotif(match.recommendedMotif);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl pt-4 md:pt-6 pb-section-sm">
      {/* Main Editorial Hero Frame matching Pinterest Reference */}
      <div className="relative rounded-2xl md:rounded-[28px] overflow-hidden border border-black/8 bg-light-surface-container-low shadow-sm">
        {/* Background Atmospheric Studio Photo + Directional Ivory Contrast Scrim */}
        <div className="relative min-h-[460px] md:min-h-[540px] flex flex-col justify-between p-6 sm:p-10 lg:p-12 pb-16 md:pb-24">
          {!backdropError ? (
            <img
              src={HERO_BACKDROP_SRC}
              alt="Studio de conseil en transformation numérique et conception produit"
              referrerPolicy="no-referrer"
              onError={() => setBackdropError(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#F3F1EC] via-[#EAE5DA] to-[#D8E1E4]" />
          )}

          {/* Measured directional scrim ensuring >7:1 legibility on the left while preserving sunlit studio on right */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#F3F1EC]/95 via-[#F3F1EC]/80 md:via-[#F3F1EC]/65 to-[#F3F1EC]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#F3F1EC]/70 via-transparent to-[#F3F1EC]/30 md:hidden"
          />

          {/* Top Row inside Hero: Left kicker + Right vertical editorial marker */}
          <div className="relative z-10 flex items-start justify-between gap-6">
            <div className="flex flex-col gap-4 md:gap-5 max-w-2xl">
              <span className="font-body text-[11px] md:text-xs font-medium uppercase tracking-[0.22em] text-light-on-surface-variant">
                Conseil — Produit — Design — Formation
              </span>

              <h1 className="font-display text-display-lg-mobile sm:text-5xl lg:text-[62px] lg:leading-[1.06] tracking-tight text-light-on-surface text-balance">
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

              {/* Hero Action Row matching Pinterest UI */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking(selectedMotif)}
                  className="inline-flex items-center gap-3 bg-light-primary text-light-on-primary font-body text-xs md:text-sm font-semibold px-6 py-3.5 rounded-full hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
                >
                  <span>Prendre rendez-vous</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <a
                  href="#services"
                  className="inline-flex items-center gap-2.5 text-light-on-surface font-body text-xs md:text-sm font-semibold pr-3 py-1.5 rounded-full hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span className="w-9 h-9 rounded-full bg-light-surface-container-lowest/90 border border-black/10 inline-flex items-center justify-center shadow-xs">
                    <Play
                      className="w-3.5 h-3.5 text-light-primary fill-light-primary ml-0.5"
                      aria-hidden="true"
                    />
                  </span>
                  <span>Découvrir mes services</span>
                </a>
              </div>
            </div>

            {/* Subtle vertical architectural note on top right */}
            <div className="hidden lg:flex flex-col items-end text-right font-body text-[11px] uppercase tracking-[0.18em] text-light-on-surface/80 bg-light-surface-container-lowest/75 backdrop-blur-sm px-4 py-3 rounded-xl border border-black/6 shrink-0">
              <span>Côte d’Ivoire</span>
              <span>Abidjan · À distance</span>
              <span>Intervention B2B &amp; B2C</span>
            </div>
          </div>
        </div>

        {/* Floating Quick-Booking / Orientation Bar overlapping hero bottom */}
        <div className="relative z-20 px-4 sm:px-8 lg:px-10 -mt-10 md:-mt-12">
          <div className="bg-light-surface-container-lowest/95 backdrop-blur-md border border-black/8 rounded-2xl lg:rounded-full p-3 lg:p-2 lg:pl-6 shadow-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-center gap-3 lg:gap-0">
            {/* Segment 1: Profil (B2B / B2C) */}
            <div className="lg:col-span-3 flex items-center gap-3 px-2 py-1 lg:border-r border-light-outline-variant">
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
                  <option value="b2b">Organisation · B2B</option>
                  <option value="b2c">Entrepreneur / Particulier · B2C</option>
                </select>
              </div>
            </div>

            {/* Segment 2: Domaine */}
            <div className="lg:col-span-3 flex items-center gap-3 px-2 lg:px-4 py-1 lg:border-r border-light-outline-variant">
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
                    <option key={s.id} value={s.id}>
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
                    <option key={m.id} value={m.id}>
                      {m.label} ({m.duration})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Segment 4: CTA Button */}
            <div className="lg:col-span-3 flex justify-end">
              <button
                type="button"
                onClick={() => onOpenBooking(selectedMotif)}
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary font-body text-xs font-semibold px-5 py-3 rounded-xl lg:rounded-full hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Planifier un créneau</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom 3-Card Bento Strip matching Pinterest UI composition */}
        <div className="px-4 sm:px-8 lg:px-10 pt-5 pb-6 md:pb-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Card 1: Featured Case Study Card */}
          <div className="lg:col-span-4 bg-light-surface-container-lowest border border-black/6 rounded-2xl p-3.5 flex flex-col justify-between gap-3 shadow-xs">
            <div className="relative h-32 rounded-xl overflow-hidden bg-light-surface-container">
              <img
                src={featuredStudy.mockupImage ?? FEATURED_CASE_IMG}
                alt={featuredStudy.mockupAlt ?? 'Aperçu de la réalisation Gouasso'}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15"
              />
              <span className="absolute top-2.5 left-2.5 bg-light-surface-container-lowest/90 backdrop-blur-xs text-light-on-surface font-body text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
                Réalisation à la une
              </span>
            </div>

            <div className="flex items-end justify-between gap-3 px-1">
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
                className="w-9 h-9 rounded-full border border-black/10 bg-light-surface-container-low hover:bg-light-primary hover:text-light-on-primary text-light-on-surface inline-flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Card 2: Center Key Numbers & Editorial Quote */}
          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-black/6 rounded-2xl p-5 flex flex-col justify-between gap-5 shadow-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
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

            <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-4">
              <div className="flex items-center -space-x-2 shrink-0">
                <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary font-label text-[11px] font-semibold inline-flex items-center justify-center ring-2 ring-white">
                  UX
                </span>
                <span className="w-8 h-8 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-[11px] font-semibold inline-flex items-center justify-center ring-2 ring-white">
                  DEV
                </span>
                <span className="w-8 h-8 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-[11px] font-semibold inline-flex items-center justify-center ring-2 ring-white">
                  IA
                </span>
              </div>

              <p className="font-body text-xs text-light-on-surface-variant italic text-pretty">
                « Du diagnostic initial au produit déployé et approprié par vos équipes. »
                <span className="block not-italic font-semibold text-light-on-surface mt-0.5">
                  Marcelin Attes · Product Builder &amp; Formateur
                </span>
              </p>
            </div>
          </div>

          {/* Card 3: Right Dark Photo Exploration Card */}
          <button
            type="button"
            onClick={onOpenAllServices}
            className="lg:col-span-3 relative min-h-[168px] rounded-2xl overflow-hidden text-left p-5 flex flex-col justify-between group cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <img
              src={METHOD_CARD_IMG}
              alt="Aperçu des fiches services et accompagnement"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25"
            />

            <span className="relative z-10 w-9 h-9 rounded-full bg-light-surface-container-lowest text-light-primary inline-flex items-center justify-center shadow-sm">
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>

            <div className="relative z-10 flex flex-col gap-0.5">
              <span className="font-display text-xl font-semibold text-white leading-tight">
                Fiches Services.
                <br />
                Livrables Clairs.
              </span>
              <span className="font-body text-xs text-white/85 mt-1">
                Consulter les 5 domaines d’intervention
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
