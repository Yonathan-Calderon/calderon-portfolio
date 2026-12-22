import { DEFAULT_LANG, type Lang } from '@/types';

/**
 * Internal URL for a page (without the base path; next/link adds it).
 *   en -> /, /projects/<slug>/      es -> /es/, /es/projects/<slug>/
 */
export function href(lang: Lang, options: { slug?: string; hash?: string } = {}): string {
  const langPart = lang === DEFAULT_LANG ? '' : `${lang}/`;
  const pagePart = options.slug ? `projects/${options.slug}/` : '';
  const hashPart = options.hash ? `#${options.hash}` : '';
  return `/${langPart}${pagePart}${hashPart}`;
}
