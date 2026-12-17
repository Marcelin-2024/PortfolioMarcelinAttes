import React from 'react';
import { Search, PenTool, Code2, GraduationCap } from 'lucide-react';
import {
  CERTIFICATIONS_LIST,
  INTERVENTIONS_HIGHLIGHTS,
  METHODOLOGY_STEPS,
  MethodologyStep,
} from '../data/content';
import { LiquidGlassSurface, RevealOnScroll } from './LiquidGlass';

export const AboutMethodologySection: React.FC = () => {
  const renderStepIcon = (name: MethodologyStep['iconName']) => {
    const className = 'w-4 h-4 text-light-primary shrink-0';
    switch (name) {
      case 'search':
        return <Search className={className} aria-hidden="true" />;
      case 'design':
        return <PenTool className={className} aria-hidden="true" />;
      case 'code':
        return <Code2 className={className} aria-hidden="true" />;
      case 'school':
        return <GraduationCap className={className} aria-hidden="true" />;
    }
  };

  return (
    <section
      id="apropos"
      className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl"
    >
      {/* Left column: Credibility, Interventions & Certifications */}
      <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
        <RevealOnScroll className="flex flex-col gap-gutter-xs">
          <span className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-light-tertiary">
            Crédibilité &amp; Pratique
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Expériences, interventions &amp; certifications
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delayMs={60}>
          <LiquidGlassSurface
            variant="elevated"
            specular={true}
            className="rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md"
          >
            <h3 className="relative z-10 font-title text-title-md text-light-on-surface">
              Interventions &amp; Consulting
            </h3>
            <p className="relative z-10 font-body text-body-md text-light-on-surface-variant text-pretty">
              Accompagnement de projets numériques, conception UX/UI et formation pratique en développement Android, web et outils d’IA en Côte d’Ivoire.
            </p>
            <ul className="relative z-10 flex flex-col gap-2 pt-gutter-xs border-t lg-divider">
              {INTERVENTIONS_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="font-body text-body-sm text-light-on-surface-variant flex items-start gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="text-light-tertiary font-label mt-0.5"
                  >
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </LiquidGlassSurface>
        </RevealOnScroll>

        <RevealOnScroll delayMs={120}>
          <LiquidGlassSurface
            variant="elevated"
            specular={true}
            className="rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md"
          >
            <h3 className="relative z-10 font-title text-title-md text-light-on-surface">
              Certifications professionnelles
            </h3>
            <p className="relative z-10 font-body text-body-md text-light-on-surface-variant text-pretty">
              Valorisation des compétences certifiées et spécialisations en ingénierie logicielle, design produit et intégration d’intelligence artificielle.
            </p>
            <ul className="relative z-10 flex flex-col gap-3 pt-gutter-xs border-t lg-divider">
              {CERTIFICATIONS_LIST.map((cert) => (
                <li key={cert.title} className="flex flex-col gap-0.5">
                  <span className="font-body text-label-lg text-light-on-surface">
                    {cert.title}
                  </span>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    {cert.detail}
                  </span>
                </li>
              ))}
            </ul>
          </LiquidGlassSurface>
        </RevealOnScroll>
      </div>

      {/* Right column: Structured Delivery Methodology */}
      <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
        <RevealOnScroll className="flex flex-col gap-gutter-xs">
          <span className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-light-tertiary">
            Méthode de travail
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Une démarche structurée orientée livraison
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-gutter-md">
          {METHODOLOGY_STEPS.map((item, index) => (
            <RevealOnScroll key={item.step} delayMs={index * 70}>
              <LiquidGlassSurface
                variant="interactive"
                specular={true}
                className="rounded-2xl p-gutter-md flex items-start gap-gutter-md"
              >
                <span className="relative z-10 w-9 h-9 rounded-full lg-clear inline-flex items-center justify-center shrink-0 mt-0.5">
                  {renderStepIcon(item.iconName)}
                </span>
                <div className="relative z-10 flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </div>
              </LiquidGlassSurface>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
