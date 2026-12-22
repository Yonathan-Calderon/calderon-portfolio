import Link from 'next/link';
import { site } from '@/config/site';
import { dictionaries } from '@/i18n';
import { href } from '@/lib/routes';
import type { Lang } from '@/types';
import { Container } from './Container';
import { ExternalLink } from './ExternalLink';

export function Footer({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  return (
    <footer className="border-t border-line py-10 text-sm text-muted">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.person}. {t.footer.rights}
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <ExternalLink lang={lang} href={site.links.github} className="hover:text-ink">
              GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink lang={lang} href={site.links.linkedin} className="hover:text-ink">
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <Link href={href(lang)} className="hover:text-ink">
              {t.footer.top}
            </Link>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
