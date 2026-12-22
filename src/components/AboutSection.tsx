import type { Lang } from '@/types';
import { dictionaries } from '@/i18n';
import { Section } from './Section';

export function AboutSection({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  return (
    <Section id="about" title={t.about.heading} intro={t.about.intro}>
      <div className="max-w-prose space-y-5 text-lg leading-relaxed">
        {t.about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <h3 className="mt-14 text-sm font-medium text-muted">{t.about.focusHeading}</h3>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {t.about.focus.map((item) => (
          <li key={item.title} className="grid gap-1 py-5 sm:grid-cols-5 sm:gap-6">
            <span className="font-semibold sm:col-span-2">{item.title}</span>
            <span className="text-muted sm:col-span-3">{item.text}</span>
          </li>
        ))}
      </ul>

      <h3 className="mt-14 text-sm font-medium text-muted">{t.about.factsHeading}</h3>
      <dl className="mt-3 divide-y divide-line border-y border-line">
        {t.about.facts.map((fact) => (
          <div key={fact.label} className="grid gap-1 py-4 sm:grid-cols-5 sm:gap-6">
            <dt className="text-muted sm:col-span-2">{fact.label}</dt>
            <dd className="sm:col-span-3">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
