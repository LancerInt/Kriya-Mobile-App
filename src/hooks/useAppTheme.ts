import { useThemeStore } from './useStore';
import { LightColors, DarkColors } from '../theme';

export function useAppTheme() {
  const { isDark } = useThemeStore();
  return isDark ? DarkColors : LightColors;
}