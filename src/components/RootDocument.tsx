import type { ReactNode } from 'react';
import '@fontsource-variable/schibsted-grotesk';
import '@/app/globals.css';
import { absoluteUrl } from '@/config/site';
import { href } from '@/lib/routes';
import type { Lang } from '@/types';

const JOB_TITLE: Record<Lang, string> = {
  en: 'Software Developer & AI Engineer',
  es: 'Desarrollador de Software e Ingeniero de IA',
};

/** <html> + <body> for one language. Each language has its own root layout (see src/app). */
export function RootDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Yonathan Calderón',
    jobTitle: JOB_TITLE[lang],
    url: absoluteUrl(href(lang)),
    sameAs: ['https://github.com/Yonathan-Calderon', 'https://linkedin.com/in/yonathanecalderon/'],
  };
  return (
    <html lang={lang}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
