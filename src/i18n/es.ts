import type { Dictionary } from './en';

export const es: Dictionary = {
  nav: {
    home: 'Inicio',
    about: 'Sobre mí',
    projects: 'Proyectos',
    stack: 'Stack técnico',
    contact: 'Contacto',
    primary: 'Principal',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
    skipToContent: 'Saltar al contenido',
    brandLabel: 'CALDERON, ir al inicio',
  },
  hero: {
    title: 'Desarrollador de Software e Ingeniero de IA',
    tagline: ['Ingeniería de software.', 'Sistemas inteligentes.'],
    intro:
      'Desarrollo aplicaciones web modernas, sistemas backend escalables y soluciones de software inteligentes.',
    ctaProjects: 'Ver proyectos',
    ctaContact: 'Contáctame',
    facts: [
      { label: 'Experiencia', value: 'Más de 4 años en desarrollo de software' },
      { label: 'Foco', value: 'Ingeniería full-stack y aplicaciones con IA' },
      { label: 'Ubicación', value: 'Buenos Aires, Argentina' },
      { label: 'Modalidad', value: 'Remoto, equipos internacionales' },
    ],
    featured: 'Proyectos destacados',
  },
  about: {
    heading: 'Sobre mí',
    intro: 'Más de cuatro años construyendo software del que otras personas dependen.',
    paragraphs: [
      'Soy desarrollador de software con más de cuatro años de experiencia profesional construyendo aplicaciones web, servicios backend y software empresarial.',
      'Trabajo en todo el stack, desde interfaces en React y TypeScript hasta servicios en Node.js e integraciones de APIs, tanto en plataformas nuevas como en la evolución de sistemas legacy existentes.',
      'Mi foco actual es la ingeniería de IA. Estudio Ciencia de Datos y sé diseñar, construir e integrar funcionalidades inteligentes en software real. Las herramientas de IA que uso hoy son Claude Code y OpenCode para el desarrollo asistido, y n8n para la automatización de flujos de trabajo.',
    ],
    focusHeading: 'En qué trabajo',
    focus: [
      {
        title: 'Desarrollo web full-stack',
        text: 'React, TypeScript, Node.js y Express, desde la interfaz hasta la base de datos.',
      },
      {
        title: 'Aplicaciones empresariales',
        text: 'Parte del equipo que puso en producción una plataforma web usada por unos 100.000 usuarios.',
      },
      {
        title: 'Modernización de sistemas legacy',
        text: 'Mantenimiento y evolución de aplicaciones Java y JSP junto a nuevas plataformas en React.',
      },
      {
        title: 'Backend e integraciones',
        text: 'APIs REST, autenticación e integraciones entre servicios y aplicaciones existentes.',
      },
      {
        title: 'Hacia la ingeniería de IA',
        text: 'Estudio Ciencia de Datos y construyo las bases para desarrollar aplicaciones inteligentes.',
      },
    ],
    factsHeading: 'Formación',
    facts: [
      { label: 'Estudios', value: 'Licenciatura en Ciencia de Datos (en curso), Universidad de la Ciudad de Buenos Aires' },
      { label: 'Técnico Superior en Análisis de Sistemas', value: 'Recibido' },
      { label: 'Técnico en Electrónica', value: 'Recibido' },
      { label: 'Idiomas', value: 'Español (nativo), inglés (conversacional)' },
    ],
  },
  projects: {
    heading: 'Proyectos',
    intro: 'Proyectos profesionales en los que trabajé. Su código fuente es privado.',
    filterLabel: 'Filtrar proyectos por categoría',
    all: 'Todos',
    categories: {
      'full-stack': 'Ingeniería Full-Stack',
      ai: 'Ingeniería de IA',
      backend: 'Ingeniería Backend',
      infra: 'Infraestructura y DevOps',
    },
    empty: {
      title: 'Estoy preparando los proyectos',
      body: 'Estoy documentando mis primeros proyectos públicos con su arquitectura, decisiones y trade-offs. Mientras tanto, el código que publico está en GitHub.',
      cta: 'Ir a GitHub',
    },
    status: { inProgress: 'En desarrollo' },
    code: 'Código',
    privateCode: 'Repositorio privado',
    demo: 'Demo en vivo',
    details: 'Ver detalles',
    opensInNewTab: '(se abre en una pestaña nueva)',
    detail: {
      back: 'Todos los proyectos',
      inProgressNote:
        'Este proyecto está en desarrollo. Las secciones de abajo describen el alcance planificado y se actualizarán a medida que se construya.',
      overview: 'Descripción general',
      problem: 'Problema',
      solution: 'Solución',
      architecture: 'Arquitectura',
      decisions: 'Decisiones técnicas',
      challenges: 'Desafíos y trade-offs',
      testing: 'Pruebas y validación',
      improvements: 'Mejoras futuras',
      technologies: 'Tecnologías',
      links: 'Enlaces',
    },
  },
  stack: {
    heading: 'Stack técnico',
    intro: 'Las herramientas que uso para construir y entregar software, agrupadas por área.',
    hint: 'Elegí una tecnología con punto para ver dónde la usé.',
    usedIn: 'Usada en',
    groups: {
      frontend: { title: 'Frontend' },
      backend: { title: 'Backend' },
      databases: { title: 'Bases de datos' },
      infrastructure: { title: 'Infraestructura y herramientas' },
      ai: {
        title: 'Ingeniería de IA',
        note: '',
      },
    },
  },
  contact: {
    heading: 'Contacto',
    intro:
      'Busco roles de AI Engineer en equipos internacionales y remotos. Si estás contratando o construyendo algo, escríbeme.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cvHeading: 'Curriculum vitae',
    cvEn: 'Descargar CV (inglés)',
    cvEs: 'Descargar CV (español)',
    cvFormat: 'PDF',
  },
  footer: {
    rights: 'Todos los derechos reservados.',
    top: 'Volver arriba',
  },
  notFound: {
    title: 'Página no encontrada',
    body: 'La página que buscas no existe o se movió.',
    back: 'Ir al inicio',
  },
};
