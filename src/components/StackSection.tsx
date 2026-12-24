import type { Lang } from '@/types';
import { dictionaries } from '@/i18n';
import { Section } from './Section';
import { TechnologyExplorer } from './TechnologyExplorer';

export function StackSection({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  return (
    <Section id="stack" title={t.stack.heading} intro={t.stack.intro}>
      <TechnologyExplorer lang={lang} />
    </Section>
  );
}
