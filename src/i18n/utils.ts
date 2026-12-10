import en from "./en";
import es from "./es";

export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;

const dictionaries = { en, es };

export function useTranslations(lang: Lang) {
    return dictionaries[lang];
}

export function switchLangPath(pathname: string, target: Lang) {
    return pathname.replace(/^\/(en|es)/, `/${target}`);
}