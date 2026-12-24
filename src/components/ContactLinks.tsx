import type { Lang } from '@/types';
import { site } from '@/config/site';
import { dictionaries } from '@/i18n';
import { ExternalLink } from './ExternalLink';

export function ContactLinks({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const rows = [
    { label: t.contact.email, text: site.email, href: `mailto:${site.email}`, external: false },
    { label: t.contact.linkedin, text: 'linkedin.com/in/yonathanecalderon', href: site.links.linkedin, external: true },
    { label: t.contact.github, text: 'github.com/Yonathan-Calderon', href: site.links.github, external: true },
  ];
  const linkClass =
    'break-all text-lg font-medium underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent';

  return (
    <dl className="divide-y divide-line border-y border-line">
      {rows.map((row) => (
        <div key={row.label} className="grid gap-1 py-5 sm:grid-cols-5 sm:gap-6">
          <dt className="text-muted sm:col-span-2">{row.label}</dt>
          <dd className="sm:col-span-3">
            {row.external ? (
              <ExternalLink lang={lang} href={row.href} className={linkClass}>
                {row.text}
              </ExternalLink>
            ) : (
              <a href={row.href} className={linkClass}>
                {row.text}
              </a>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
