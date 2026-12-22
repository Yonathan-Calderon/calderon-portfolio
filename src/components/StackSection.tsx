import type { Lang } from '@/types';
import { stack } from '@/content/stack';
import { dictionaries } from '@/i18n';
import { Section } from './Section';
import { TechnologyGroup } from './TechnologyGroup';

export function StackSection({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  return (
    <Section id="stack" title={t.stack.heading} intro={t.stack.intro}>
      <div className="divide-y divide-line border-y border-line">
        {stack.map((group) => (
          <TechnologyGroup key={group.id} group={group} lang={lang} />
        ))}
      </div>
    </Section>
  );
}
