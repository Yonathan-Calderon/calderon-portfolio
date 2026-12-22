import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/config/site';
import { projects } from '@/content/projects';
import { href } from '@/lib/routes';
import { LANGS } from '@/types';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { slug?: string }[] = [{}, ...projects.map((p) => ({ slug: p.slug }))];
  return LANGS.flatMap((lang) =>
    pages.map((page) => ({
      url: absoluteUrl(href(lang, page)),
      alternates: {
        languages: Object.fromEntries(LANGS.map((l) => [l, absoluteUrl(href(l, page))])),
      },
    })),
  );
}
