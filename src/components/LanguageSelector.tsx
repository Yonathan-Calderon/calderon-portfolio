'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { dictionaries } from '@/i18n';
import { href } from '@/lib/routes';
import { LANGS, type Lang } from '@/types';

const LABELS = { en: 'EN', es: 'ES' } as const;
const NAMES = { en: 'English', es: 'Español' } as const;

/** Extracts the project slug from the current pathname, if any. */
function slugFromPath(pathname: string): string | undefined {
  const match = pathname.match(/\/projects\/([^/]+)\/?$/);
  return match?.[1];
}

export function LanguageSelector({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const pathname = usePathname();
  const router = useRouter();
  const slug = slugFromPath(pathname);

  return (
    <div role="group" aria-label={t.nav.language} className="flex items-center gap-1 text-sm">
      {LANGS.map((code, index) => {
        const target = href(code, { slug });
        return (
          <span key={code} className="flex items-center gap-1">
            {index > 0 ? (
              <span aria-hidden="true" className="text-line">
                /
              </span>
            ) : null}
            <Link
              href={target}
              lang={code}
              hrefLang={code}
              aria-label={NAMES[code]}
              aria-current={code === lang ? 'true' : undefined}
              // Keep the current #section when switching language.
              onClick={(event) => {
                const hash = window.location.hash;
                if (hash && code !== lang) {
                  event.preventDefault();
                  router.push(`${target}${hash}`);
                }
              }}
              className={
                code === lang
                  ? 'rounded px-1.5 py-1 font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4'
                  : 'rounded px-1.5 py-1 text-muted hover:text-ink'
              }
            >
              {LABELS[code]}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
