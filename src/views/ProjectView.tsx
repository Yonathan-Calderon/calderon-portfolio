import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/Container';
import { DisabledCodeButton } from '@/components/DisabledCodeButton';
import { ExternalLink } from '@/components/ExternalLink';
import { BulletList, Prose, ProjectDetailSection } from '@/components/ProjectDetailSection';
import { publicUrl } from '@/config/site';
import { projects } from '@/content/projects';
import { dictionaries } from '@/i18n';
import { href } from '@/lib/routes';
import type { Lang } from '@/types';

export function ProjectView({ lang, slug }: { lang: Lang; slug: string }) {
  const t = dictionaries[lang];
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const { details, image } = project;
  const labels = t.projects.detail;

  return (
    <Container className="pb-20 pt-12 sm:pt-16">
      <Link href={href(lang, { hash: 'projects' })} className="text-muted hover:text-ink">
        {labels.back}
      </Link>

      <header className="mt-8 grid gap-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-8">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
            <span>{t.projects.categories[project.category]}</span>
            {project.status === 'in-progress' ? (
              <span className="rounded-full border border-accent/40 px-2.5 py-0.5 text-sm font-medium text-accent">
                {t.projects.status.inProgress}
              </span>
            ) : null}
          </p>
          <h1 className="mt-2 text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            {project.name[lang]}
          </h1>
          <p className="mt-5 max-w-prose text-xl text-muted">{project.description[lang]}</p>
        </div>
        <div className="md:col-span-4 md:pt-8">
          <ul className="flex flex-wrap gap-3 md:flex-col md:items-start" aria-label={labels.links}>
            {!project.links.repo ? (
              <li>
                <DisabledCodeButton lang={lang} />
              </li>
            ) : (
              <li>
                <ExternalLink
                  lang={lang}
                  href={project.links.repo}
                  className="inline-block rounded-md bg-ink px-5 py-2.5 font-medium text-paper transition-colors hover:bg-accent"
                >
                  {t.projects.code}
                </ExternalLink>
              </li>
            )}
            {project.links.demo ? (
              <li>
                <ExternalLink
                  lang={lang}
                  href={project.links.demo}
                  className="inline-block rounded-md border border-ink px-5 py-2.5 font-medium transition-colors hover:bg-ink hover:text-paper"
                >
                  {t.projects.demo}
                </ExternalLink>
              </li>
            ) : null}
          </ul>
        </div>
      </header>

      {project.status === 'in-progress' ? (
        <p className="mt-10 max-w-prose rounded-md border border-line bg-white px-4 py-3 text-muted">{labels.inProgressNote}</p>
      ) : null}

      {image ? (
        <img
          src={publicUrl(image.src)}
          alt={image.alt[lang]}
          width={image.width}
          height={image.height}
          decoding="async"
          className="mt-12 w-full rounded-md border border-line"
        />
      ) : null}

      <div className="mt-12">
        {project.technologies.length > 0 ? (
          <ProjectDetailSection title={labels.technologies}>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li key={tech} className="rounded-md border border-line bg-white px-3 py-1.5 text-[0.95rem]">
                  {tech}
                </li>
              ))}
            </ul>
          </ProjectDetailSection>
        ) : null}

        {details?.overview ? (
          <ProjectDetailSection title={labels.overview}>
            <Prose text={details.overview[lang]} />
          </ProjectDetailSection>
        ) : null}
        {details?.problem ? (
          <ProjectDetailSection title={labels.problem}>
            <Prose text={details.problem[lang]} />
          </ProjectDetailSection>
        ) : null}
        {details?.solution ? (
          <ProjectDetailSection title={labels.solution}>
            <Prose text={details.solution[lang]} />
          </ProjectDetailSection>
        ) : null}
        {details?.architecture ? (
          <ProjectDetailSection title={labels.architecture}>
            <Prose text={details.architecture[lang]} />
          </ProjectDetailSection>
        ) : null}
        {details?.decisions ? (
          <ProjectDetailSection title={labels.decisions}>
            <BulletList items={details.decisions[lang]} />
          </ProjectDetailSection>
        ) : null}
        {details?.challenges ? (
          <ProjectDetailSection title={labels.challenges}>
            <BulletList items={details.challenges[lang]} />
          </ProjectDetailSection>
        ) : null}
        {details?.testing ? (
          <ProjectDetailSection title={labels.testing}>
            <Prose text={details.testing[lang]} />
          </ProjectDetailSection>
        ) : null}
        {details?.improvements ? (
          <ProjectDetailSection title={labels.improvements}>
            <BulletList items={details.improvements[lang]} />
          </ProjectDetailSection>
        ) : null}
      </div>
    </Container>
  );
}
