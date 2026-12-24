import type { Project } from '@/types';

// Proyecto laboral: sin `links.repo`, el botón "Code" aparece deshabilitado.
export const providerPortal: Project = {
  slug: 'healthcare-provider-portal',
  name: {
    en: "Healthcare Provider Portal",
    es: "Portal de Prestadores",
  },
  category: 'full-stack',
  featured: true,
  description: {
    en: "A web platform that modernizes the digital experience of healthcare providers, serving approximately 100,000 users.",
    es: "Una plataforma web que moderniza la experiencia digital de los prestadores de salud, con una base aproximada de 100.000 usuarios.",
  },
  technologies: [
    'React',
    'TypeScript',
    'Node.js',
    'Express',
    'JavaScript',
    'Next.js',
    'Tailwind CSS',
    'REST APIs',
    'SQL Server',
    'Docker',
    'Kubernetes',
    'Git',
    'CI/CD',
  ],
  links: {},
  details: {
    overview: {
      en: "I contributed to the development and production launch of this platform.\n\nI developed and integrated solutions involving authentication, backend services and integration with existing applications.",
      es: "Participé en el desarrollo y la puesta en producción de esta plataforma.\n\nDesarrollé e integré soluciones con autenticación, servicios backend e integración con aplicaciones existentes.",
    },
  },
};
