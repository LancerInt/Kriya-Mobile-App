import { useLocaleStore } from './useStore';

type I18nField = { en: string; zh: string; ar: string; fr: string };

export function useTranslation() {
  const { locale } = useLocaleStore();
  function t(field: I18nField): string {
    return field[locale as keyof I18nField] ?? field.en;
  }
  function tStr(strings: Record<string, string>): string {
    return strings[locale] ?? strings['en'];
  }
  return { t, tStr, locale };
}