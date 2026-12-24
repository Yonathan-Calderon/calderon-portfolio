import type { Lang } from '@/types';
import { publicUrl, site } from '@/config/site';
import { dictionaries } from '@/i18n';
import { ContactLinks } from './ContactLinks';
import { Section } from './Section';

export function ContactSection({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const buttonClass =
    'group inline-flex items-center gap-2 rounded-md border border-ink px-5 py-2.5 font-medium transition-colors hover:border-accent hover:bg-accent hover:text-paper';

  return (
    <Section id="contact" title={t.contact.heading}>
      <p className="max-w-prose text-xl leading-relaxed">{t.contact.intro}</p>

      <div className="mt-10">
        <ContactLinks lang={lang} />
      </div>

      <h3 className="mt-14 text-sm font-medium text-muted">{t.contact.cvHeading}</h3>
      <div className="mt-3 flex flex-wrap gap-3">
        <a href={publicUrl(site.cv.en.path)} download className={buttonClass} hrefLang="en">
          {t.contact.cvEn}
          <span className="text-sm text-muted group-hover:text-paper">{t.contact.cvFormat}</span>
        </a>
        <a href={publicUrl(site.cv.es.path)} download className={buttonClass} hrefLang="es">
          {t.contact.cvEs}
          <span className="text-sm text-muted group-hover:text-paper">{t.contact.cvFormat}</span>
        </a>
      </div>
    </Section>
  );
}
