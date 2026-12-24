import type { Lang } from '@/types';

/** Central site configuration. Edit values here, not in components. */
export const site = {
  brand: 'CALDERON',
  person: 'Yonathan Calderón',
  email: 'yonathanecalderon@gmail.com',
  links: {
    github: 'https://github.com/Yonathan-Calderon',
    linkedin: 'https://linkedin.com/in/yonathanecalderon/',
  },
  /**
   * CV files. Paths are relative to the /public folder.
   * Put the real PDFs at:
   *   public/cv/Yonathan-Calderon-CV-EN.pdf
   *   public/cv/Yonathan-Calderon-CV-ES.pdf
   * or change the paths below if you name them differently.
   */
  cv: {
    en: { path: 'cv/Yonathan-Calderon-CV-EN.pdf' },
    es: { path: 'cv/Yonathan-Calderon-CV-ES.pdf' },
  } satisfies Record<Lang, { path: string }>,
} as const;

const rawBase = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').trim().replace(/^\/+|\/+$/g, '');

/** Base path: "" or "/<repo>". next/link adds it automatically; plain <a>/<img> need publicUrl(). */
export const BASE_PATH = rawBase ? `/${rawBase}` : '';

/** Public origin of the site (no base path, no trailing slash). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/+$/, '');

/** URL for a file inside /public, respecting the base path. */
export const publicUrl = (path: string): string => `${BASE_PATH}/${path.replace(/^\/+/, '')}`;

/** Absolute public URL for an internal pathname such as "/es/". */
export const absoluteUrl = (pathname: string): string => `${SITE_URL}${BASE_PATH}${pathname}`;
