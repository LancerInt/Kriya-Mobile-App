import { useLocaleStore } from '../hooks/useStore';
type I18nField = { en: string; zh: string; ar: string; fr: string };
export function t(field: I18nField): string {
  const locale = useLocaleStore.getState().locale as keyof I18nField;
  return field[locale] ?? field.en;
}
export function tr(key: string): string { return key; }