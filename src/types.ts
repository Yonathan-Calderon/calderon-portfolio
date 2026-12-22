export type Lang = 'en' | 'es';
export const LANGS: readonly Lang[] = ['en', 'es'];
export const DEFAULT_LANG: Lang = 'en';

/** A value that exists once per supported language. */
export type Localized<T> = Record<Lang, T>;

export type ProjectCategory = 'full-stack' | 'ai' | 'backend' | 'infra';

export interface ProjectImage {
  /** Path inside /public, e.g. "projects/my-project/cover.webp" (no leading slash). */
  src: string;
  alt: Localized<string>;
  width: number;
  height: number;
}

export interface ProjectDetails {
  /** Longer description. Separate paragraphs with a blank line. */
  overview?: Localized<string>;
  problem?: Localized<string>;
  solution?: Localized<string>;
  architecture?: Localized<string>;
  /** One item per decision. */
  decisions?: Localized<string[]>;
  /** Challenges and trade-offs, one item each. */
  challenges?: Localized<string[]>;
  testing?: Localized<string>;
  improvements?: Localized<string[]>;
}

export interface Project {
  /** URL-safe identifier. Used in /projects/<slug>/. Never change it once published. */
  slug: string;
  /** Project names are not translated. */
  name: string;
  category: ProjectCategory;
  /** Featured projects are also listed in the home hero. */
  featured?: boolean;
  /** Shown as a badge. Use 'in-progress' while the project is being built; remove it when finished. */
  status?: 'in-progress';
  /** Short description shown on cards. */
  description: Localized<string>;
  technologies: string[];
  image?: ProjectImage;
  links: {
    repo?: string;
    demo?: string;
  };
  details?: ProjectDetails;
}

export interface StackGroup {
  id: 'frontend' | 'backend' | 'databases' | 'infrastructure' | 'ai';
  items: string[];
}
