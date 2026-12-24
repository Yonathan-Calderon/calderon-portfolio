'use client';

import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { projects } from '@/content/projects';
import { stack } from '@/content/stack';
import { dictionaries } from '@/i18n';
import { href } from '@/lib/routes';
import type { Lang } from '@/types';
import { TechnologyGroup } from './TechnologyGroup';

export const projectsUsing = (tech: string) => projects.filter((p) => p.technologies.includes(tech));

/** Stack groups that show which projects used each technology. */
export function TechnologyExplorer({ lang }: { lang: Lang }) {
  const [selected, setSelected] = useState<string | null>(null);
  // Technologies that share a project with the selected one.
  const connected = new Set(selected ? projectsUsing(selected).flatMap((p) => p.technologies) : []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target as Element).closest('[data-tech]')) setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [selected]);

  return (
    <>
      <p className="mb-6 flex items-center gap-2 text-sm text-muted">
        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
        {dictionaries[lang].stack.hint}
      </p>
      <div className="divide-y divide-line border-y border-line">
        {stack.map((group) => (
          <TechnologyGroup
            key={group.id}
            group={group}
            lang={lang}
            selected={selected}
            connected={connected}
            onSelect={setSelected}
          />
        ))}
      </div>
    </>
  );
}

interface ChipProps {
  name: string;
  lang: Lang;
  open: boolean;
  highlighted: boolean;
  onSelect: (name: string | null) => void;
}

export function TechnologyChip({ name, lang, open, highlighted, onSelect }: ChipProps) {
  const used = projectsUsing(name);
  const popover = useRef<HTMLDivElement>(null);

  // Keeps the popover inside the screen on narrow devices.
  useLayoutEffect(() => {
    const el = popover.current;
    if (!open || !el) return;
    el.style.transform = '';
    const overflow = el.getBoundingClientRect().right - (document.documentElement.clientWidth - 12);
    if (overflow > 0) el.style.transform = `translateX(${-overflow}px)`;
  }, [open]);

  const base = 'rounded-md border bg-white px-3 py-1.5 text-[0.95rem] transition-colors';
  const tone = highlighted ? 'border-accent text-accent' : 'border-line';

  if (used.length === 0) return <li className={`${base} ${tone}`}>{name}</li>;

  return (
    <li
      data-tech
      className="relative"
      onPointerEnter={(e) => e.pointerType === 'mouse' && onSelect(name)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && onSelect(null)}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) onSelect(null);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        onFocus={() => onSelect(name)}
        onClick={() => onSelect(name)}
        className={`${base} ${tone} flex cursor-pointer items-center gap-2`}
      >
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
        {name}
      </button>

      {open ? (
        // The top padding bridges the gap, so the mouse can reach the links.
        <div ref={popover} className="absolute left-0 top-full z-20 w-64 pt-2">
          <div className="pop-in rounded-md border border-line bg-white p-3 text-sm shadow-lg">
            <p className="text-muted">{dictionaries[lang].stack.usedIn}</p>
            <ul className="mt-1">
              {used.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={href(lang, { slug: project.slug })}
                    className="block py-1 font-medium text-accent underline underline-offset-4 hover:text-accent-strong"
                  >
                    {project.name[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </li>
  );
}
