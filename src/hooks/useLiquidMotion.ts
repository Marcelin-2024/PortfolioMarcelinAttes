import { useEffect, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

export function useSupportsFinePointer(): boolean {
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setFinePointer(mq.matches);
    const handler = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return finePointer;
}

export function useScrollMetrics(sectionIds: string[]) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState<string>(
    sectionIds[0] ?? 'accueil'
  );

  useEffect(() => {
    let rafId = 0;
    const headerOffset = 132;

    const updateScroll = () => {
      rafId = 0;
      const currentY = window.scrollY;
      setScrollY(currentY);
      setScrolled(currentY > 28);

      if (currentY <= 80) {
        setActiveSection('accueil');
        return;
      }

      const nearBottom =
        window.innerHeight + currentY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom && sectionIds.includes('contact')) {
        setActiveSection('contact');
        return;
      }

      let currentActive = sectionIds[0] ?? 'accueil';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= headerOffset) {
          currentActive = id;
        }
      }
      setActiveSection(currentActive);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [sectionIds]);

  return { scrolled, scrollY, activeSection, setActiveSection };
}
