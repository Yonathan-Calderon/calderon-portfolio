import type { ReactNode } from 'react';

interface Props {
  title: string;
  children: ReactNode;
}

/** A titled block on the project page. Same layout as the home sections. */
export function ProjectDetailSection({ title, children }: Props) {
  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-8">
      <h2 className="text-xl font-semibold tracking-tight md:col-span-4">{title}</h2>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

export function Prose({ text }: { text: string }) {
  return (
    <div className="max-w-prose space-y-4 text-lg leading-relaxed">
      {text
        .split(/\n\s*\n/)
        .filter(Boolean)
        .map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="max-w-prose list-disc space-y-3 pl-5 text-lg leading-relaxed marker:text-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
