import type { Project } from '@/types';

// Proyecto laboral: sin `links.repo`, el botón "Code" aparece deshabilitado.
export const landingPages: Project = {
  slug: 'landing-pages',
  name: {
    en: "Landing Pages and Websites",
    es: "Landing Pages y Sitios Web",
  },
  category: 'full-stack',
  description: {
    en: "Landing pages, websites and promotional pages for advertising campaigns.",
    es: "Landing pages, sitios web y páginas promocionales para campañas publicitarias.",
  },
  technologies: [],
  links: {},
  details: {
    overview: {
      en: "I developed and built these pages in collaboration with Marketing and Sales, with a focus on lead acquisition and conversion.",
      es: "Desarrollé y maqueté estas páginas en colaboración con Marketing y Ventas, con foco en la captación de clientes y la conversión.",
    },
  },
};
