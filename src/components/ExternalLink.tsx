import type { AnchorHTMLAttributes } from 'react';
import { dictionaries } from '@/i18n';
import type { Lang } from '@/types';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; lang: Lang };

/** Link to another site. Opens in a new tab and announces it to screen readers. */
export function ExternalLink({ children, lang, ...rest }: Props) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only"> {dictionaries[lang].projects.opensInNewTab}</span>
    </a>
  );
}
