import type { Project } from '@/types';

/**
 * TEMPLATE — not imported anywhere, never shown on the site.
 * Copy this file to e.g. `my-project.ts`, fill in REAL information,
 * import it in `index.ts` and add it to the `projects` array.
 *
 * Every field under `details` is optional: only the ones you provide are rendered.
 */
export const projectTemplate: Project = {
  slug: 'project-slug',
  name: { en: 'Project name', es: 'Nombre del proyecto' },
  category: 'full-stack', // 'full-stack' | 'ai' | 'backend' | 'infra'
  featured: false,
  description: {
    en: 'One or two sentences about what the project does.',
    es: 'Una o dos oraciones sobre qué hace el proyecto.',
  },
  technologies: ['TypeScript', 'React'],
  // image: {
  //   src: 'projects/project-slug/cover.webp', // file in public/projects/project-slug/
  //   alt: { en: 'Screenshot of …', es: 'Captura de …' },
  //   width: 1600,
  //   height: 1000,
  // },
  links: {
    repo: 'https://github.com/Yonathan-Calderon/project-slug',
    // demo: 'https://…',
  },
  details: {
    overview: { en: '…', es: '…' },
    problem: { en: '…', es: '…' },
    solution: { en: '…', es: '…' },
    architecture: { en: '…', es: '…' },
    decisions: { en: ['…'], es: ['…'] },
    challenges: { en: ['…'], es: ['…'] },
    testing: { en: '…', es: '…' },
    improvements: { en: ['…'], es: ['…'] },
  },
};
