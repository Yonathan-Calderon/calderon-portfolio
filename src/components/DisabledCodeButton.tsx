import { dictionaries } from '@/i18n';
import type { Lang } from '@/types';

/** "Code" button for projects whose repository cannot be published. */
export function DisabledCodeButton({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];

  return (
    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <button
        type="button"
        disabled
        className="cursor-not-allowed rounded-md border border-line bg-paper px-4 py-2 font-medium text-muted opacity-60"
      >
        {t.projects.code}
      </button>
      <span className="text-sm font-normal text-muted">{t.projects.privateCode}</span>
    </span>
  );
}
