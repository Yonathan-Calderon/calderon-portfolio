import type { Project } from '@/types';

export const llmEvalHarness: Project = {
  slug: 'llm-eval-harness',
  name: 'LLM Eval Harness',
  category: 'ai',
  status: 'in-progress',
  description: {
    en: `A test suite that measures accuracy, cost and latency every time a prompt or a model changes.`,
    es: `Una suite de pruebas que mide precisión, costo y latencia cada vez que cambia un prompt o un modelo.`,
  },
  technologies: ['Python', 'JSON', 'LLM API', 'GitHub Actions'],
  links: { repo: 'https://github.com/Yonathan-Calderon' },
  details: {
    overview: {
      en: `An evaluation harness for the AI features of this portfolio. It runs a fixed set of test cases (for example 20 to 50 support tickets with their correct answers) and reports how well a prompt or a model performs.`,
      es: `Un arnés de evaluación para las funcionalidades de IA de este portfolio. Ejecuta un conjunto fijo de casos de prueba (por ejemplo, de 20 a 50 tickets de soporte con sus respuestas correctas) e informa qué tan bien rinde un prompt o un modelo.`,
    },
    problem: {
      en: `Changing a prompt or switching a model can quietly make a system worse. Without numbers, improvements are opinions.`,
      es: `Cambiar un prompt o cambiar de modelo puede empeorar un sistema sin que nadie lo note. Sin números, las mejoras son opiniones.`,
    },
    solution: {
      en: `Keep a versioned dataset of cases and expected results, run it against any configuration and record accuracy, cost per ticket (tokens) and response time, so two runs can be compared.`,
      es: `Mantener un dataset versionado de casos y resultados esperados, ejecutarlo contra cualquier configuración y registrar precisión, costo por ticket (tokens) y tiempo de respuesta, para poder comparar dos corridas.`,
    },
    architecture: {
      en: `A Python command-line runner that reads cases from JSON files, calls the system under test, scores each result and writes a report. Runs can be triggered from a GitHub Actions workflow.`,
      es: `Un runner de línea de comandos en Python que lee casos desde archivos JSON, llama al sistema bajo prueba, puntúa cada resultado y escribe un reporte. Las corridas se pueden disparar desde un workflow de GitHub Actions.`,
    },
    decisions: {
      en: [
        `Datasets live in the repository, versioned with the code.`,
        `Exact-match scoring for structured outputs such as category and urgency; a separate, clearly labelled approach for free-text answers.`,
        `Every report stores the prompt, model and settings used, so results are reproducible.`,
      ],
      es: [
        `Los datasets viven en el repositorio, versionados junto con el código.`,
        `Puntuación por coincidencia exacta para salidas estructuradas como categoría y urgencia, y un enfoque separado y claramente identificado para respuestas en texto libre.`,
        `Cada reporte guarda el prompt, el modelo y la configuración usados, para que los resultados sean reproducibles.`,
      ],
    },
    challenges: {
      en: [`Building a test set that is representative without being tiny or biased.`, `Scoring free-text answers fairly.`],
      es: [`Armar un conjunto de pruebas representativo sin que sea diminuto ni sesgado.`, `Puntuar respuestas en texto libre de forma justa.`],
    },
    testing: {
      en: `Planned: tests for the scoring functions themselves, since the harness is only useful if its measurements can be trusted.`,
      es: `Planificado: pruebas de las propias funciones de puntuación, porque el arnés solo sirve si se puede confiar en sus mediciones.`,
    },
    improvements: {
      en: [`Comparison view between two runs.`, `Model routing and response caching experiments, measured with this harness.`, `Lightweight fine-tuning (LoRA) experiments.`],
      es: [`Vista de comparación entre dos corridas.`, `Experimentos de enrutamiento entre modelos y caché de respuestas, medidos con este arnés.`, `Experimentos de fine-tuning ligero (LoRA).`],
    },
  },
};
