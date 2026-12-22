'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site } from '@/config/site';
import { dictionaries } from '@/i18n';
import { href } from '@/lib/routes';
import type { Lang } from '@/types';
import { Container } from './Container';
import { LanguageSelector } from './LanguageSelector';
import { Navigation } from './Navigation';

export function Header({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu when the page changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href={href(lang)} aria-label={t.nav.brandLabel} className="rounded text-[1.05rem] font-bold tracking-[0.18em]">
          {site.brand}
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden md:block">
            <Navigation lang={lang} orientation="horizontal" />
          </div>
          <LanguageSelector lang={lang} />
          <button
            type="button"
            className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              {open ? (
                <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 7h16M3 15h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-paper md:hidden">
          <Container className="pb-4">
            <Navigation lang={lang} orientation="vertical" onNavigate={() => setOpen(false)} />
          </Container>
        </div>
      ) : null}
    </header>
  );
}
