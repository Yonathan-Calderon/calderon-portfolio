import type { Project } from '@/types';

export const supportMcpServer: Project = {
  slug: 'support-mcp-server',
  name: 'Support MCP Server',
  category: 'backend',
  status: 'in-progress',
  description: {
    en: `An MCP server that lets AI clients such as Claude Desktop query and update support data through a secure, controlled interface.`,
    es: `Un servidor MCP que permite a clientes de IA como Claude Desktop consultar y actualizar datos de soporte mediante una interfaz segura y controlada.`,
  },
  technologies: ['TypeScript', 'Node.js', 'MCP', 'PostgreSQL', 'REST APIs'],
  links: { repo: 'https://github.com/Yonathan-Calderon' },
  details: {
    overview: {
      en: `A Model Context Protocol (MCP) server that acts as a bridge between existing AI chat applications and the data and services of the support system built in the other projects.`,
      es: `Un servidor de Model Context Protocol (MCP) que actúa como puente entre aplicaciones de chat con IA existentes y los datos y servicios del sistema de soporte construido en los otros proyectos.`,
    },
    problem: {
      en: `Connecting every AI client to internal data with custom integrations does not scale, and giving a model direct database access is unsafe.`,
      es: `Conectar cada cliente de IA a datos internos con integraciones a medida no escala, y darle a un modelo acceso directo a la base de datos es inseguro.`,
    },
    solution: {
      en: `Expose a small set of well-described tools and read-only resources over MCP (search tickets, read a ticket, update its status), reusing the existing API so the same rules and validations apply.`,
      es: `Exponer por MCP un conjunto pequeño de herramientas bien descritas y recursos de solo lectura (buscar tickets, leer un ticket, actualizar su estado), reutilizando la API existente para que apliquen las mismas reglas y validaciones.`,
    },
    architecture: {
      en: `A Node.js MCP server written in TypeScript that talks to the support REST API, not directly to the database. Authentication on every call, and a clear split between read tools and write tools.`,
      es: `Un servidor MCP en Node.js escrito en TypeScript que habla con la API REST de soporte, no directamente con la base de datos. Autenticación en cada llamada y una separación clara entre herramientas de lectura y de escritura.`,
    },
    decisions: {
      en: [
        `Read-only by default: write tools are opt-in and limited.`,
        `Reuse the REST API as the single place where business rules live.`,
        `Tool descriptions and input schemas written carefully, since they are what the model sees.`,
      ],
      es: [
        `Solo lectura por defecto: las herramientas de escritura son opcionales y limitadas.`,
        `Reutilizar la API REST como único lugar donde viven las reglas de negocio.`,
        `Descripciones y esquemas de entrada de las herramientas escritos con cuidado, porque es lo que ve el modelo.`,
      ],
    },
    challenges: {
      en: [`Authenticating and authorizing calls coming from an AI client.`, `Preventing a model from chaining tools into unintended actions.`],
      es: [`Autenticar y autorizar llamadas que vienen de un cliente de IA.`, `Evitar que un modelo encadene herramientas en acciones no previstas.`],
    },
    testing: {
      en: `Planned: tests for each tool's schema and permissions, and manual checks from a real MCP client.`,
      es: `Planificado: pruebas del esquema y los permisos de cada herramienta, y verificaciones manuales desde un cliente MCP real.`,
    },
    improvements: {
      en: [`Per-user permissions.`, `Rate limiting.`, `A command-line client with natural-language commands on top of the same API.`],
      es: [`Permisos por usuario.`, `Límite de solicitudes.`, `Un cliente de línea de comandos con instrucciones en lenguaje natural sobre la misma API.`],
    },
  },
};
