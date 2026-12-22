import type { StackGroup } from '@/types';

/**
 * Technologies by category. Group titles live in the translations.
 * Add a technology by appending it to the right `items` array.
 * Only list what you can discuss in an interview. No levels or percentages.
 */
export const stack: StackGroup[] = [
  { id: 'frontend', items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Tailwind CSS'] },
  { id: 'backend', items: ['Node.js', 'Express', 'REST APIs'] },
  { id: 'databases', items: ['PostgreSQL', 'SQL Server', 'SQL'] },
  { id: 'infrastructure', items: ['Docker', 'Kubernetes', 'Git', 'GitHub', 'CI/CD', 'Postman', 'Jira'] },
  // Tools used today. Add AI libraries/frameworks only after shipping a project with them.
  { id: 'ai', items: ['Python', 'Claude Code', 'OpenCode', 'n8n'] },
];
