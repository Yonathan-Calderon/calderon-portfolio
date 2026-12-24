import { publicUrl } from '@/config/site';
import Link from 'next/link';
import { href } from '@/lib/routes';
import { dictionaries } from '@/i18n';
import type { Project, Lang } from '@/types';
import { DisabledCodeButton } from './DisabledCodeButton';
import { ExternalLink } from './ExternalLink';

export function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const t = dictionaries[lang];
  const { image } = project;

  return (
    <article
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--mx', `${event.clientX - box.left}px`);
        event.currentTarget.style.setProperty('--my', `${event.clientY - box.top}px`);
      }}
      className="spotlight relative flex w-full flex-col overflow-hidden rounded-md border border-line bg-white transition-colors focus-within:border-accent hover:border-accent/50"
    >
      {image ? (
        <img
          src={publicUrl(image.src)}
          alt={image.alt[lang]}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full border-b border-line object-cover"
        />
      ) : null}

      <div className="flex flex-1 flex-col p-5">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          <span>{t.projects.categories[project.category]}</span>
          {project.status === 'in-progress' ? (
            <span className="rounded-full border border-accent/40 px-2 py-0.5 text-xs font-medium text-accent">
              {t.projects.status.inProgress}
            </span>
          ) : null}
        </p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight">
          {/* Stretched link: the whole card opens the project page. */}
          <Link
            href={href(lang, { slug: project.slug })}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {project.name[lang]}
          </Link>
        </h3>
        <p className="mt-2 text-muted">{project.description[lang]}</p>

        {project.technologies.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm" aria-label={t.projects.detail.technologies}>
            {project.technologies.map((tech) => (
              <li key={tech} className="rounded bg-paper px-2 py-0.5 text-ink">
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-sm font-medium">
          {project.links.repo ? (
            <ExternalLink lang={lang} href={project.links.repo} className="relative z-10 text-accent underline underline-offset-4 hover:text-accent-strong">
              {t.projects.code}
            </ExternalLink>
          ) : (
            <DisabledCodeButton lang={lang} />
          )}
          {project.links.demo ? (
            <ExternalLink lang={lang} href={project.links.demo} className="relative z-10 text-accent underline underline-offset-4 hover:text-accent-strong">
              {t.projects.demo}
            </ExternalLink>
          ) : null}
        </div>
      </div>
    </article>
  );
}
