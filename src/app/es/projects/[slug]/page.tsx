import { notFound } from 'next/navigation';
import { projects } from '@/content/projects';
import { pageMetadata } from '@/lib/metadata';
import { projectParams } from '@/lib/projectParams';
import { ProjectView } from '@/views/ProjectView';

type Props = { params: Promise<{ slug: string }> };

// Only the slugs returned by generateStaticParams exist (static export).
export const dynamicParams = false;

export function generateStaticParams() {
  return projectParams();
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return pageMetadata('es', projects.some((p) => p.slug === slug) ? slug : undefined);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!projects.some((p) => p.slug === slug)) notFound();
  return <ProjectView lang="es" slug={slug} />;
}
