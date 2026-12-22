# CALDERON — Portfolio de Yonathan Calderón (Next.js)

Sitio personal bilingüe (EN por defecto / ES) hecho con **Next.js (App Router) + TypeScript + Tailwind CSS v4**, exportado como sitio estático para GitHub Pages.

## Probar en local

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev          # http://localhost:3000
```

Para probar el build estático exacto que se publica:

```bash
npm run build        # genera la carpeta /out
npm start            # sirve /out (usa npx serve)
```

Después del primer `npm install`, subí el `package-lock.json` al repositorio.

## Decisiones de arquitectura

| Tema | Decisión | Por qué |
| --- | --- | --- |
| Next.js en GitHub Pages | `output: 'export'` + `trailingSlash: true` (`next.config.mjs`) | GitHub Pages solo sirve archivos estáticos: no hay servidor Node, ni middleware, ni optimizador de imágenes. |
| Idiomas | Dos layouts raíz: `src/app/(en)` → `/` y `src/app/es` → `/es/` | Cada idioma tiene su `<html lang>` correcto y su URL indexable, sin redirecciones (que no existen en export). |
| Proyectos | `/projects/<slug>/` y `/es/projects/<slug>/` con `generateStaticParams` | Se pre-renderiza una página por proyecto. Agregar un proyecto no requiere tocar rutas. |
| SEO | `generateMetadata` / `metadata` (canonical, hreflang, Open Graph, Twitter), JSON-LD, `sitemap.ts`, `robots.ts` | Todo nativo de Next, por idioma. Lógica en `src/lib/metadata.ts`. |
| Componentes | Server Components por defecto; `'use client'` solo en Header, Navegación, selector de idioma y filtro de proyectos | Menos JavaScript en el navegador. |
| Contenido | Textos en `src/i18n/`, proyectos en `src/content/projects/`, stack en `src/content/stack.ts`, contacto en `src/config/site.ts` | Contenido separado de la presentación. |
| Tipografía | Schibsted Grotesk autoalojada (`@fontsource-variable`) | Sin pedidos a Google Fonts. |

### Limitaciones de GitHub Pages / export estático

- No hay redirecciones ni rewrites: por eso el inglés vive en `/` y el español en `/es/`, sin pasar por `/en/`.
- Una URL inexistente muestra la página 404 por defecto de Next (sin el estilo del sitio). Es esperado.
- Si el repositorio no se llama `<usuario>.github.io`, el sitio vive en `/<repo>/`. El workflow lo calcula solo; en local se controla con `NEXT_PUBLIC_BASE_PATH`.
- Los `<img>` y `<a download>` planos no reciben el base path automáticamente; por eso se usa `publicUrl()` (`src/config/site.ts`).
- Mientras no haya proyectos, `generateStaticParams` devuelve un slug marcador (`_`) que responde 404 (ver `src/lib/projectParams.ts`). Es necesario porque el export no admite una lista vacía.

## Estructura

```
.github/workflows/deploy.yml   Deploy a GitHub Pages
public/
  cv/                          ← poné acá los PDF del CV (ver README.txt)
  projects/                    ← capturas de proyectos
  favicon.svg, og-image.png, .nojekyll
src/
  app/(en)/                    layout, home y proyectos en inglés (/)
  app/es/                      layout, home y proyectos en español (/es/)
  app/sitemap.ts, robots.ts    SEO
  views/                       HomeView, ProjectView (compartidas por ambos idiomas)
  components/                  Header, Navigation, LanguageSelector, Hero, ProjectCard, TechnologyGroup, ContactLinks, Footer…
  config/site.ts, seo.json     Datos del sitio, rutas de CV, SEO por idioma
  content/projects/            Proyectos (centralizado)
  content/stack.ts             Tecnologías por categoría
  i18n/en.ts, es.ts            Traducciones
  lib/                         routes, metadata, projectParams
```

## Agregar un proyecto

1. Copiá `src/content/projects/_template.ts` a `mi-proyecto.ts` y completá **información real**. Los campos de `details` son opcionales: solo se muestran los que completes.
2. Importalo en `src/content/projects/index.ts` y agregalo al array:

   ```ts
   import { miProyecto } from './mi-proyecto';
   export const projects: Project[] = [miProyecto];
   ```
3. Imágenes: guardalas en `public/projects/<slug>/` (WebP, ~1600 px de ancho) y completá `image` (`src`, `alt` en/es, `width`, `height`).
4. `featured: true` lo muestra también en el hero.
5. Los filtros por categoría aparecen solos cuando hay más de una categoría.

Categorías: `full-stack`, `ai`, `backend`, `infra`.

## Actualizar traducciones

- Interfaz y secciones: `src/i18n/en.ts` y `src/i18n/es.ts` (`es.ts` está tipado contra `en.ts`: si falta una clave, TypeScript lo marca).
- Proyectos: cada campo lleva `{ en, es }`.
- SEO: `src/config/seo.json`.

## Agregar los PDF del CV

```
public/cv/Yonathan-Calderon-CV-EN.pdf
public/cv/Yonathan-Calderon-CV-ES.pdf
```

Si los nombrás distinto, cambiá las rutas en `src/config/site.ts`. Hasta que existan, los botones darán 404.

## Deploy en GitHub Pages

1. Subí el código a la rama `main` de un repositorio de GitHub.
2. En **Settings → Pages**, elegí **Source: GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/deploy.yml`.

Variables de entorno (`.env` en local, calculadas por el workflow en CI):

- `NEXT_PUBLIC_SITE_URL`: origen público, sin barra final ni base path.
- `NEXT_PUBLIC_BASE_PATH`: vacío para `<usuario>.github.io` o dominio propio; `/<repo>` para un sitio de proyecto.

Dominio propio: en **Settings → Secrets and variables → Actions → Variables** definí `SITE_URL` (por ejemplo `https://calderon.dev`) y `BASE_PATH` con el valor `-` (significa raíz).

Probar en local con base path:

```bash
NEXT_PUBLIC_BASE_PATH=/mi-repo NEXT_PUBLIC_SITE_URL=https://yonathan-calderon.github.io npm run build
```

## Checklist antes de publicar

- [ ] Poner los dos PDF del CV en `public/cv/`.
- [ ] Revisar `.env` si usás dominio propio.
- [ ] Revisar los textos de About y Contact (redactados a partir de tu CV).
- [ ] Al cargar proyectos reales, confirmar que el estado vacío desaparece.
- [ ] Correr Lighthouse sobre el build.
