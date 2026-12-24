import type { Project } from '@/types';
import { landingPages } from './landing-pages';
import { providerExtranet } from './provider-extranet';
import { providerPortal } from './provider-portal';
import { quoteGenerator } from './quote-generator';

/**
 * Central list of projects. This is the only file you edit to add a project.
 * See README.md ("Adding a project") and _template.ts for every supported field.
 *
 * Projects without `links.repo` show a disabled "Code" button.
 */
export const projects: Project[] = [providerPortal, quoteGenerator, providerExtranet, landingPages];
