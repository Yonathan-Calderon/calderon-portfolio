import type { ReactNode } from 'react';
import { RootDocument } from '@/components/RootDocument';
import { SiteShell } from '@/components/SiteShell';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <RootDocument lang="es">
      <SiteShell lang="es">{children}</SiteShell>
    </RootDocument>
  );
}
