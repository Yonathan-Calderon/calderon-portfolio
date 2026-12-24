import type { Project } from '@/types';

// Proyecto laboral: sin `links.repo`, el botón "Code" aparece deshabilitado.
export const quoteGenerator: Project = {
  slug: 'custom-quote-generator',
  name: {
    en: "Custom Quote Generator",
    es: "Generador de Presupuestos",
  },
  category: 'full-stack',
  featured: true,
  description: {
    en: "A system that generates personalized quotes and helps the sales team follow up on potential customers.",
    es: "Un sistema que genera presupuestos personalizados y facilita al equipo de ventas el seguimiento de potenciales clientes.",
  },
  technologies: ['React', 'Node.js', 'Google Sheets'],
  links: {},
  details: {
    overview: {
      en: "I designed and developed both the frontend and the backend.\n\nProspective customer data is stored for follow-up, and records are automatically centralized in a Google Sheets sales pipeline.",
      es: "Desarrollé el frontend y el backend del sistema.\n\nLos datos de los potenciales clientes se almacenan para su seguimiento y los registros se centralizan automáticamente en un funnel comercial en Google Sheets.",
    },
  },
};
