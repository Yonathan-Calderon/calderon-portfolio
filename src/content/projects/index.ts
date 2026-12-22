import type { Project } from '@/types';
import { llmEvalHarness } from './llm-eval-harness';
import { supportDocsRag } from './support-docs-rag';
import { supportMcpServer } from './support-mcp-server';
import { ticketTriageAgent } from './ticket-triage-agent';

/**
 * Central list of projects. This is the only file you edit to add a project.
 * See README.md ("Adding a project") and _template.ts for every supported field.
 *
 * Projects with `status: 'in-progress'` show an "In development" badge.
 * Remove that line (and replace `links.repo` with the real repository) when a project is done.
 */
export const projects: Project[] = [supportDocsRag, ticketTriageAgent, supportMcpServer, llmEvalHarness];
