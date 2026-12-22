import { projects } from '@/content/projects';

/**
 * Static params for /projects/[slug]/.
 *
 * `output: 'export'` needs a non-empty list. While there are no projects yet we return
 * a placeholder slug; the page calls notFound() for it, so it never shows content
 * and it is not listed in the sitemap.
 */
export const PLACEHOLDER_SLUG = '_';

export function projectParams(): { slug: string }[] {
  return projects.length > 0 ? projects.map((p) => ({ slug: p.slug })) : [{ slug: PLACEHOLDER_SLUG }];
}
