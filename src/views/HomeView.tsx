import { AboutSection } from '@/components/AboutSection';
import { ContactSection } from '@/components/ContactSection';
import { Hero } from '@/components/Hero';
import { ProjectsSection } from '@/components/ProjectsSection';
import { StackSection } from '@/components/StackSection';
import type { Lang } from '@/types';

export function HomeView({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero lang={lang} />
      <AboutSection lang={lang} />
      <ProjectsSection lang={lang} />
      <StackSection lang={lang} />
      <ContactSection lang={lang} />
    </>
  );
}
