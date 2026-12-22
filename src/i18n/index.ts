import type { Lang } from '../types';
import { en, type Dictionary } from './en';
import { es } from './es';

export const dictionaries: Record<Lang, Dictionary> = { en, es };
export type { Dictionary };
