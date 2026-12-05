import { en } from "./en";
import { id } from "./id";
import type { Dictionary, Locale } from "./types";

const dictionaries: Record<Locale, Dictionary> = { en, id };

export const LOCALES: Locale[] = ["en", "id"];

export const hasLocale = (value: string): value is Locale =>
  value in dictionaries;

export const getDictionary = (locale: Locale) => dictionaries[locale];

export type { Dictionary, Locale };
