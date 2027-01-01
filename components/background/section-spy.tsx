// components/background/section-spy.tsx

'use client';

import { useEffect } from 'react';

const SECTION_IDS = [
  'top',
  'about',
  'stack',
  'work',
  'experience',
  'words',
  'contact',
];

export function SectionSpy() {
  useEffect(() => {
    let ticking = false;
    let raf = 0;

    const update = () => {
      ticking = false;

      const probe = window.scrollY + window.innerHeight * 0.35;
      let active = 'top';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;

        const top = el.getBoundingClientRect().top + window.scrollY;

        if (top <= probe) {
          active = id;
        }
      }

      document.body.dataset.section = active;
    };

    const onScroll = () => {
      if (ticking) return;

      ticking = true;
      raf = window.requestAnimationFrame(update);
    };

    update();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}