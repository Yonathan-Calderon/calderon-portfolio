import type { ReactNode } from 'react';
import { dictionaries } from '@/i18n';
import type { Lang } from '@/types';
import { Footer } from './Footer';
import { Header } from './Header';

export function SiteShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = dictionaries[lang];
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {t.nav.skipToContent}
      </a>
      <Header lang={lang} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer lang={lang} />
    </>
  );
}
