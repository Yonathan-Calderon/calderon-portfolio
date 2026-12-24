export const en = {
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    stack: 'Technical Stack',
    contact: 'Contact',
    primary: 'Primary',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    skipToContent: 'Skip to content',
    brandLabel: 'CALDERON, go to the home page',
  },
  hero: {
    title: 'Software Developer & AI Engineer',
    tagline: ['Engineering software.', 'Building intelligent systems.'],
    intro:
      'Building modern web applications, scalable backend systems and intelligent software solutions.',
    ctaProjects: 'View projects',
    ctaContact: 'Get in touch',
    facts: [
      { label: 'Experience', value: '4+ years in software development' },
      { label: 'Focus', value: 'Full-stack engineering and AI-powered applications' },
      { label: 'Based in', value: 'Buenos Aires, Argentina' },
      { label: 'Working', value: 'Remote, international teams' },
    ],
    featured: 'Featured projects',
  },
  about: {
    heading: 'About',
    intro: 'Four years of building software that other people depend on.',
    paragraphs: [
      'I am a software developer with more than four years of professional experience building web applications, backend services and enterprise software.',
      'I work across the full stack, from React and TypeScript interfaces to Node.js services and API integrations, on new platforms as well as on the evolution of existing legacy systems.',
      'My current focus is AI engineering. I am studying Data Science, and I know how to design, build and integrate intelligent features into real software. The AI tools I use today are Claude Code and OpenCode for AI-assisted development, and n8n for workflow automation.',
    ],
    focusHeading: 'What I work on',
    focus: [
      {
        title: 'Full-stack web development',
        text: 'React, TypeScript, Node.js and Express, from the interface down to the database.',
      },
      {
        title: 'Enterprise applications',
        text: 'Part of the team that shipped a web platform used by roughly 100,000 users.',
      },
      {
        title: 'Legacy system modernization',
        text: 'Maintaining and evolving Java and JSP applications alongside newer React platforms.',
      },
      {
        title: 'Backend and integrations',
        text: 'REST APIs, authentication and integrations between existing services and applications.',
      },
      {
        title: 'Toward AI engineering',
        text: 'Studying Data Science and building the foundations to ship intelligent applications.',
      },
    ],
    factsHeading: 'Background',
    facts: [
      { label: 'Education', value: 'BSc in Data Science (in progress), Universidad de la Ciudad de Buenos Aires' },
      { label: 'Systems Analysis technical degree', value: 'Graduated' },
      { label: 'Electronics technician', value: 'Graduated' },
      { label: 'Languages', value: 'Spanish (native), English (conversational)' },
    ],
  },
  projects: {
    heading: 'Projects',
    intro: 'Professional projects I have worked on. Their source code is private.',
    filterLabel: 'Filter projects by category',
    all: 'All',
    categories: {
      'full-stack': 'Full-Stack Engineering',
      ai: 'AI Engineering',
      backend: 'Backend Engineering',
      infra: 'Infrastructure & DevOps',
    },
    empty: {
      title: 'Projects are being prepared',
      body: 'I am documenting my first public projects with their architecture, decisions and trade-offs. Until they are ready, the code I publish appears on GitHub.',
      cta: 'Visit GitHub',
    },
    status: { inProgress: 'In development' },
    code: 'Code',
    privateCode: 'Private repository',
    demo: 'Live demo',
    details: 'Read details',
    opensInNewTab: '(opens in a new tab)',
    detail: {
      back: 'All projects',
      inProgressNote:
        'This project is in development. The sections below describe its planned scope and will be updated as it is built.',
      overview: 'Overview',
      problem: 'Problem',
      solution: 'Solution',
      architecture: 'Architecture',
      decisions: 'Technical decisions',
      challenges: 'Challenges and trade-offs',
      testing: 'Testing and validation',
      improvements: 'Future improvements',
      technologies: 'Technologies',
      links: 'Links',
    },
  },
  stack: {
    heading: 'Technical Stack',
    intro: 'The tools I use to build and ship software, grouped by area.',
    hint: 'Select a technology with a dot to see where I used it.',
    usedIn: 'Used in',
    groups: {
      frontend: { title: 'Frontend' },
      backend: { title: 'Backend' },
      databases: { title: 'Databases' },
      infrastructure: { title: 'Infrastructure & Tools' },
      ai: {
        title: 'AI Engineering',
        note: '',
      },
    },
  },
  contact: {
    heading: 'Contact',
    intro:
      'I am looking for Full-Stack Developer and AI Engineer roles with international and remote teams. If you are hiring or building something, write to me.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cvHeading: 'Curriculum vitae',
    cvEn: 'Download CV (English)',
    cvEs: 'Download CV (Spanish)',
    cvFormat: 'PDF',
  },
  footer: {
    rights: 'All rights reserved.',
    top: 'Back to top',
  },
  notFound: {
    title: 'Page not found',
    body: 'The page you are looking for does not exist or has moved.',
    back: 'Go to the home page',
  },
};

export type Dictionary = typeof en;
