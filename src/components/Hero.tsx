import type { Lang } from '@/types';
import { site } from '@/config/site';
// import { projects } from '@/content/projects'; // Featured projects are temporarily hidden.
import Link from 'next/link';
import { href } from '@/lib/routes';
import { dictionaries } from '@/i18n';
import { Container } from './Container';
import { ExternalLink } from './ExternalLink';
import { NodeNetwork } from './NodeNetwork';

export function Hero({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  // const featured = projects.filter((p) => p.featured);

  return (
    <section id="home" aria-labelledby="home-title" className="relative isolate pb-20 pt-16 sm:pb-28 sm:pt-24">
      <NodeNetwork className="hero-network absolute inset-x-0 top-0 -z-10 h-[36rem] w-full" />
      <Container>
        <p className="text-lg leading-snug">
          <span className="block font-semibold">{site.person}</span>
          <span className="block text-accent">{t.hero.title}</span>
        </p>

        <h1
          id="home-title"
          className="mt-8 text-[clamp(2.25rem,6.4vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.035em]"
        >
          <span className="block">{t.hero.tagline[0]}</span>
          <span className="block text-muted">{t.hero.tagline[1]}</span>
        </h1>

        <p className="mt-8 max-w-xl text-lg text-muted sm:text-xl">{t.hero.intro}</p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href={href(lang, { hash: 'projects' })}
            className="rounded-md border border-ink px-5 py-3 font-medium transition-colors hover:border-accent hover:bg-accent hover:text-paper"
          >
            {t.hero.ctaProjects}
          </Link>
          <Link
            href={href(lang, { hash: 'contact' })}
            className="rounded-md border border-ink px-5 py-3 font-medium transition-colors hover:border-accent hover:bg-accent hover:text-paper"
          >
            {t.hero.ctaContact}
          </Link>
          <p className="flex gap-6 font-medium">
            <ExternalLink lang={lang} href={site.links.github} className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent">
              GitHub
            </ExternalLink>
            <ExternalLink lang={lang} href={site.links.linkedin} className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent">
              LinkedIn
            </ExternalLink>
          </p>
        </div>

        <dl className="mt-20 grid gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.hero.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="mt-1 font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>

        {/* Featured projects are temporarily hidden; restore this block when ready.
        {featured.length > 0 ? (
          <div className="mt-16">
            <h2 className="text-sm font-medium text-muted">{t.hero.featured}</h2>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {featured.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={href(lang, { slug: project.slug })}
                    className="grid gap-1 py-5 transition-colors hover:text-accent sm:grid-cols-12 sm:gap-6"
                  >
                    <span className="text-xl font-semibold tracking-tight sm:col-span-4">{project.name[lang]}</span>
                    <span className="text-muted sm:col-span-5">{project.description[lang]}</span>
                    <span className="text-sm text-muted sm:col-span-3 sm:text-right">
                      {project.technologies.slice(0, 3).join(', ')}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        */}
      </Container>
    </section>
  );
}
