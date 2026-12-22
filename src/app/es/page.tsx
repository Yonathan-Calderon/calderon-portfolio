import { pageMetadata } from '@/lib/metadata';
import { HomeView } from '@/views/HomeView';

export const metadata = pageMetadata('es');

export default function Page() {
  return <HomeView lang="es" />;
}
