import type { Metadata } from 'next';
import seo from '@/config/seo.json';
import { absoluteUrl, publicUrl } from '@/config/site';
import { projects } from '@/content/projects';
import { href } from './routes';
import type { Lang } from '@/types';

/** Language-aware SEO metadata for the home page or a project page. */
export function pageMetadata(lang: Lang, slug?: string): Metadata {
  const project = slug ? projects.find((p) => p.slug === slug) : undefined;
  const title = project ? `${project.name[lang]} | CALDERON` : seo[lang].title;
  const description = project ? project.description[lang] : seo[lang].description;
  const url = absoluteUrl(href(lang, { slug }));
  const image = absoluteUrl('/og-image.png');

  return {
    title: { absolute: title },
    description,
    authors: [{ name: 'Yonathan Calderón' }],
    alternates: {
      canonical: url,
      languages: {
        en: absoluteUrl(href('en', { slug })),
        es: absoluteUrl(href('es', { slug })),
        'x-default': absoluteUrl(href('en', { slug })),
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'CALDERON',
      title,
      description,
      url,
      locale: seo[lang].locale,
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    icons: { icon: publicUrl('favicon.svg') },
  };
}
