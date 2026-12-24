import type { StackGroup, Lang } from '@/types';
import { dictionaries } from '@/i18n';
import { TechnologyChip } from './TechnologyExplorer';

interface Props {
  group: StackGroup;
  lang: Lang;
  selected: string | null;
  connected: Set<string>;
  onSelect: (name: string | null) => void;
}

export function TechnologyGroup({ group, lang, selected, connected, onSelect }: Props) {
  const t = dictionaries[lang];
  const copy = t.stack.groups[group.id];
  const note = 'note' in copy ? copy.note : undefined;

  return (
    <div className="grid gap-4 py-7 sm:grid-cols-[11rem_1fr] sm:gap-8">
      <div>
        <h3 className="font-semibold">{copy.title}</h3>
        {note ? <p className="mt-2 max-w-[16rem] text-sm text-muted">{note}</p> : null}
      </div>
      <ul className="flex flex-wrap content-start gap-2" aria-label={copy.title}>
        {group.items.map((item) => (
          <TechnologyChip
            key={item}
            name={item}
            lang={lang}
            open={selected === item}
            highlighted={connected.has(item)}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </div>
  );
}
