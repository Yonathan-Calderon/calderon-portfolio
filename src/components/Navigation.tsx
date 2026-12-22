'use client';

import Link from 'next/link';
import { dictionaries } from '@/i18n';
import { href } from '@/lib/routes';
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
    { label: t.nav.home, to: href(lang) },
    { label: t.nav.about, to: href(lang, { hash: 'about' }) },
    { label: t.nav.projects, to: href(lang, { hash: 'projects' }) },
    { label: t.nav.stack, to: href(lang, { hash: 'stack' }) },
    { label: t.nav.contact, to: href(lang, { hash: 'contact' }) },
  ];

  return (
    <nav aria-label={t.nav.primary}>
      <ul className={horizontal ? 'flex items-center gap-7' : 'flex flex-col'}>
        {items.map((item) => (
          <li key={item.to}>
            <Link
              href={item.to}
              onClick={onNavigate}
              className={
                horizontal
                  ? 'rounded text-[0.95rem] text-muted transition-colors hover:text-ink'
                  : 'block border-b border-line py-4 text-lg font-medium'
              }
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
