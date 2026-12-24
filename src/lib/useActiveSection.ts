'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const IDS = ['home', 'about', 'projects', 'stack', 'contact'];

/** Id of the home section being read, or null on pages without those sections. */
export function useActiveSection(): string | null {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const sections = IDS.map((id) => document.getElementById(id)).filter((el) => el !== null);
      // The last section that has passed the upper third of the screen.
      let current = sections.filter((el) => el.getBoundingClientRect().top <= window.innerHeight / 3).pop();
      // The last section may be too short to get that far.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1];
      }
      setActive(current?.id ?? sections[0]?.id ?? null);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  return active;
}
