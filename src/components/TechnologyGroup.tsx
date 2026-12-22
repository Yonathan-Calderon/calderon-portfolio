import type { StackGroup, Lang } from '@/types';
import { dictionaries } from '@/i18n';

export function TechnologyGroup({ group, lang }: { group: StackGroup; lang: Lang }) {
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
          <li key={item} className="rounded-md border border-line bg-white px-3 py-1.5 text-[0.95rem]">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
