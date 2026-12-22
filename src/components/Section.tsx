import type { ReactNode } from 'react';
import { Container } from './Container';

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

/** Consistent two-column section: title on the left, content on the right. */
export function Section({ id, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 border-t border-line py-20 sm:py-28">
      <Container className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight">
            {title}
          </h2>
          {intro ? <p className="mt-3 max-w-xs text-muted">{intro}</p> : null}
        </div>
        <div className="md:col-span-8">{children}</div>
      </Container>
    </section>
  );
}
