import type { Project } from '@/types';

export const ticketTriageAgent: Project = {
  slug: 'ticket-triage-agent',
  name: 'Ticket Triage Agent',
  category: 'ai',
  featured: true,
  status: 'in-progress',
  description: {
    en: `An agent that reads support tickets, classifies them into structured JSON and runs backend actions through function calling.`,
    es: `Un agente que lee tickets de soporte, los clasifica en JSON estructurado y ejecuta acciones en el backend mediante function calling.`,
  },
  technologies: ['TypeScript', 'Node.js', 'PostgreSQL', 'Function calling', 'LLM API'],
  links: { repo: 'https://github.com/Yonathan-Calderon' },
  details: {
    overview: {
      en: `A step beyond a chat: the model does not only reply with text, it decides which action to run. The agent receives a ticket or an email, classifies it by category and urgency and calls backend functions to act on it, handing the case to a person when needed.`,
      es: `Un paso más allá del chat: el modelo no solo responde con texto, decide qué acción ejecutar. El agente recibe un ticket o un correo, lo clasifica por categoría y urgencia y llama a funciones del backend para actuar, derivando el caso a una persona cuando hace falta.`,
    },
    problem: {
      en: `Triage is repetitive, and free-text model output cannot be plugged directly into a system that needs predictable data.`,
      es: `La clasificación de tickets es repetitiva, y la salida en texto libre de un modelo no se puede conectar directamente a un sistema que necesita datos predecibles.`,
    },
    solution: {
      en: `Force the model to answer in a fixed JSON shape (category and urgency), validate it, and expose a small set of functions the model may call: update the ticket in the database, move or label an email, or escalate to a person.`,
      es: `Obligar al modelo a responder con un JSON de forma fija (categoría y urgencia), validarlo y exponer un conjunto pequeño de funciones que el modelo puede llamar: actualizar el ticket en la base de datos, mover o etiquetar un correo o derivarlo a una persona.`,
    },
    architecture: {
      en: `Node.js service with a ticket intake endpoint, a classification step with schema validation, and a function registry executed by the backend. PostgreSQL stores tickets and an audit log of every action the agent takes.`,
      es: `Servicio en Node.js con un endpoint de ingreso de tickets, un paso de clasificación con validación de esquema y un registro de funciones que ejecuta el backend. PostgreSQL guarda los tickets y un registro de auditoría de cada acción del agente.`,
    },
    decisions: {
      en: [
        `The model proposes actions, the backend decides: only allow-listed functions run, with validated arguments.`,
        `Low-confidence or invalid output goes to a person instead of being retried blindly.`,
        `Every action is written to an audit log.`,
      ],
      es: [
        `El modelo propone acciones y el backend decide: solo se ejecutan funciones de una lista permitida, con argumentos validados.`,
        `La salida inválida o de baja confianza va a una persona en lugar de reintentarse a ciegas.`,
        `Cada acción queda registrada en un log de auditoría.`,
      ],
    },
    challenges: {
      en: [`Deciding which actions are safe to automate and which always need approval.`, `Keeping classifications consistent for similar tickets.`],
      es: [`Decidir qué acciones son seguras de automatizar y cuáles siempre requieren aprobación.`, `Mantener clasificaciones consistentes para tickets similares.`],
    },
    testing: {
      en: `Planned: tests for schema validation and for the function registry, and a labelled ticket set run through the LLM Eval Harness.`,
      es: `Planificado: pruebas de la validación de esquema y del registro de funciones, y un conjunto de tickets etiquetados evaluado con el LLM Eval Harness.`,
    },
    improvements: {
      en: [`Email provider integration.`, `Human approval queue for sensitive actions.`, `Routing to different models by difficulty.`],
      es: [`Integración con un proveedor de correo.`, `Cola de aprobación humana para acciones sensibles.`, `Enrutamiento a distintos modelos según la dificultad.`],
    },
  },
};
