'use client';

import { useState } from 'react';
import { site } from '@/config/site';
import { projects } from '@/content/projects';
import { dictionaries } from '@/i18n';
import type { ProjectCategory, Lang } from '@/types';
import { ExternalLink } from './ExternalLink';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

export function ProjectsSection({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const [category, setCategory] = useState<ProjectCategory | 'all'>('all');

  const categories = Array.from(new Set(projects.map((p) => p.category)));
  const visible = category === 'all' ? projects : projects.filter((p) => p.category === category);

  return (
    <Section id="projects" title={t.projects.heading} intro={t.projects.intro}>
      {projects.length === 0 ? (
        <div className="rounded-md border border-dashed border-line px-6 py-10 sm:px-10">
          <h3 className="text-xl font-semibold tracking-tight">{t.projects.empty.title}</h3>
          <p className="mt-3 max-w-prose text-muted">{t.projects.empty.body}</p>
          <ExternalLink lang={lang}
            href={site.links.github}
            className="mt-6 inline-block rounded-md border border-ink px-5 py-2.5 font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            {t.projects.empty.cta}
          </ExternalLink>
        </div>
      ) : (
        <>
          {categories.length > 1 ? (
            <div role="group" aria-label={t.projects.filterLabel} className="mb-8 flex flex-wrap gap-2">
              {(['all', ...categories] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={category === value}
                  onClick={() => setCategory(value)}
                  className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
                    category === value
                      ? 'border-ink bg-ink text-paper'
                      : 'border-line text-muted hover:border-ink hover:text-ink'
                  }`}
                >
                  {value === 'all' ? t.projects.all : t.projects.categories[value]}
                </button>
              ))}
            </div>
          ) : null}
          <ul className="grid gap-6 sm:grid-cols-2">
            {visible.map((project) => (
              <li key={project.slug} className="flex">
                <ProjectCard project={project} lang={lang} />
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
}
