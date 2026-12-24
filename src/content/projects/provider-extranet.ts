import type { Project } from '@/types';

// Proyecto laboral: sin `links.repo`, el botón "Code" aparece deshabilitado.
export const providerExtranet: Project = {
  slug: 'provider-extranet',
  name: {
    en: "Provider Extranet",
    es: "Extranet de Prestadores",
  },
  category: 'full-stack',
  description: {
    en: "A legacy enterprise platform that healthcare providers use to manage professional and administrative tasks.",
    es: "Una plataforma empresarial legacy que los prestadores de salud usan para realizar gestiones profesionales y administrativas.",
  },
  technologies: ['Java', 'JSP'],
  links: {},
  details: {
    overview: {
      en: "I maintained and enhanced the platform, and developed and maintained features for the applications integrated into it.",
      es: "Me encargué del mantenimiento y la evolución de la plataforma, y desarrollé y mantuve funcionalidades en las aplicaciones integradas a ella.",
    },
  },
};
