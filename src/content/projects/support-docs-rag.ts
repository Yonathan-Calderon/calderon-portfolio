import type { Project } from '@/types';

export const supportDocsRag: Project = {
  slug: 'support-docs-rag',
  name: 'Support Docs RAG Assistant',
  category: 'ai',
  featured: true,
  status: 'in-progress',
  description: {
    en: `A chatbot that answers questions about internal documentation and policies using only the content of the documents, with citations.`,
    es: `Un chatbot que responde preguntas sobre documentación y políticas internas usando solo el contenido de los documentos, con citas.`,
  },
  technologies: ['TypeScript', 'Node.js', 'PostgreSQL', 'pgvector', 'LLM API'],
  links: { repo: 'https://github.com/Yonathan-Calderon' },
  details: {
    overview: {
      en: `A retrieval-augmented generation (RAG) system for support teams. It ingests company documents, finds the passages relevant to a question and answers from them, saying so when the documents do not contain the answer.\n\nIt is the base of the other projects in this portfolio: the same documents and tickets feed the triage agent, the MCP server and the evaluation harness.`,
      es: `Un sistema de generación aumentada por recuperación (RAG) para equipos de soporte. Ingiere documentos de la empresa, encuentra los pasajes relevantes para una pregunta y responde a partir de ellos, indicando cuando los documentos no contienen la respuesta.\n\nEs la base de los demás proyectos del portfolio: los mismos documentos y tickets alimentan al agente de clasificación, al servidor MCP y al arnés de evaluación.`,
    },
    problem: {
      en: `Support teams lose time searching policies and manuals, and a plain language model will confidently invent answers when it lacks the source.`,
      es: `Los equipos de soporte pierden tiempo buscando en políticas y manuales, y un modelo de lenguaje sin fuente inventa respuestas con total seguridad.`,
    },
    solution: {
      en: `Split documents into passages (chunking), store their embeddings in PostgreSQL with pgvector, retrieve the closest passages for each question and instruct the model to answer only from them, returning the sources. If nothing relevant is found, the answer says so.`,
      es: `Dividir los documentos en pasajes (chunking), guardar sus embeddings en PostgreSQL con pgvector, recuperar los pasajes más cercanos a cada pregunta e indicarle al modelo que responda solo a partir de ellos, devolviendo las fuentes. Si no se encuentra nada relevante, la respuesta lo dice.`,
    },
    architecture: {
      en: `Node.js API with an ingestion pipeline (extract text from PDF and Word files, chunk, embed, store) and a query endpoint (embed the question, similarity search, build the prompt, answer with citations). PostgreSQL with pgvector as the single datastore. The model provider sits behind a small interface.`,
      es: `API en Node.js con un pipeline de ingesta (extraer texto de PDF y Word, dividir, generar embeddings, guardar) y un endpoint de consulta (embedding de la pregunta, búsqueda por similitud, armado del prompt, respuesta con citas). PostgreSQL con pgvector como único almacén de datos. El proveedor del modelo queda detrás de una interfaz pequeña.`,
    },
    decisions: {
      en: [
        `PostgreSQL with pgvector instead of a dedicated vector database, to operate a single datastore. Alternatives such as Chroma or Pinecone can be compared later.`,
        `Hallucination control through context: the model may only use retrieved passages, and "not found" is a valid answer.`,
        `Citations are part of the response contract, not an optional extra.`,
      ],
      es: [
        `PostgreSQL con pgvector en lugar de una base vectorial dedicada, para operar un único almacén de datos. Alternativas como Chroma o Pinecone se pueden comparar más adelante.`,
        `Control de alucinaciones mediante contexto: el modelo solo puede usar los pasajes recuperados, y "no encontrado" es una respuesta válida.`,
        `Las citas son parte del contrato de la respuesta, no un agregado opcional.`,
      ],
    },
    challenges: {
      en: [
        `Chunk size and overlap trade off context against precision. To be settled by measuring, using the evaluation harness.`,
        `Different formats (PDF, Word, spreadsheets) lose structure when converted to text.`,
      ],
      es: [
        `El tamaño y el solapamiento de los fragmentos equilibran contexto contra precisión. Se definirán midiendo, con el arnés de evaluación.`,
        `Los distintos formatos (PDF, Word, hojas de cálculo) pierden estructura al convertirse en texto.`,
      ],
    },
    testing: {
      en: `Planned: unit tests for chunking and for the API contract, and retrieval quality measured with the LLM Eval Harness project.`,
      es: `Planificado: pruebas unitarias del chunking y del contrato de la API, y calidad de recuperación medida con el proyecto LLM Eval Harness.`,
    },
    improvements: {
      en: [`Spreadsheet ingestion.`, `Hybrid search (keyword plus vector).`, `Access control per document collection.`],
      es: [`Ingesta de hojas de cálculo.`, `Búsqueda híbrida (palabras clave más vectorial).`, `Control de acceso por colección de documentos.`],
    },
  },
};
