'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { dictionaries } from '@/i18n';
import { href } from '@/lib/routes';
import { useActiveSection } from '@/lib/useActiveSection';
import type { Lang } from '@/types';

interface NavigationProps {
  lang: Lang;
  orientation: 'horizontal' | 'vertical';
  onNavigate?: () => void;
}

export function Navigation({ lang, orientation, onNavigate }: NavigationProps) {
  const t = dictionaries[lang];
  const horizontal = orientation === 'horizontal';
  const items = [
    { id: 'home', label: t.nav.home, to: href(lang) },
    { id: 'about', label: t.nav.about, to: href(lang, { hash: 'about' }) },
    { id: 'projects', label: t.nav.projects, to: href(lang, { hash: 'projects' }) },
    { id: 'stack', label: t.nav.stack, to: href(lang, { hash: 'stack' }) },
    { id: 'contact', label: t.nav.contact, to: href(lang, { hash: 'contact' }) },
  ];

  const active = useActiveSection();
  const list = useRef<HTMLUListElement>(null);
  const [line, setLine] = useState<{ left: number; width: number } | null>(null);

  // Moves the underline below the active link. Re-measures if the menu changes size.
  useEffect(() => {
    const el = list.current;
    if (!el || !horizontal) return;
    const measure = () => {
      const link = el.querySelector<HTMLElement>('[aria-current="location"]');
      setLine(link ? { left: link.offsetLeft, width: link.offsetWidth } : null);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, [active, lang, horizontal]);

  return (
    <nav aria-label={t.nav.primary}>
      <ul ref={list} className={horizontal ? 'relative flex items-center gap-7' : 'flex flex-col'}>
        {items.map((item) => (
          <li key={item.to}>
            <Link
              href={item.to}
              onClick={onNavigate}
              aria-current={active === item.id ? 'location' : undefined}
              className={
                horizontal
                  ? 'rounded text-[0.95rem] text-muted transition-colors hover:text-ink aria-[current=location]:text-ink'
                  : 'block border-b border-line py-4 text-lg font-medium aria-[current=location]:text-accent'
              }
            >
              {item.label}
            </Link>
          </li>
        ))}
        {horizontal && line ? (
          <li
            aria-hidden="true"
            className="absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300"
            style={{ width: line.width, transform: `translateX(${line.left}px)` }}
          />
        ) : null}
      </ul>
    </nav>
  );
}
