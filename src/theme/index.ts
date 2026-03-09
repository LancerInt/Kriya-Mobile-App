export const LightColors = {
  bg: '#f8faf8', bgCard: '#ffffff', bgCard2: '#f0f7f1',
  bgSurface: '#e8f5ea', bgSurfaceHover: '#d4edda',
  primary: '#2d7a3a', primaryLight: '#3da34e', primaryDark: '#1e5228',
  accent: '#f97316', accentLight: '#fb923c', accentDark: '#ea580c',
  success: '#2d7a3a', error: '#ef4444', earth: '#f97316',
  white: '#ffffff', black: '#000000',
  textPrimary: '#1a2e1c', textSecondary: '#3d5c42',
  textMuted: '#7a9b7e', textGreen: '#2d7a3a', textOrange: '#f97316',
  border: 'rgba(45,122,58,0.15)', borderLight: 'rgba(45,122,58,0.3)',
  borderMuted: 'rgba(0,0,0,0.06)', borderOrange: 'rgba(249,115,22,0.3)',
};

export const DarkColors = {
  bg: '#050d08', bgCard: '#0a1a0f', bgCard2: '#0f2318',
  bgSurface: '#112214', bgSurfaceHover: '#163020',
  primary: '#22c55e', primaryLight: '#4ade80', primaryDark: '#16a34a',
  accent: '#f97316', accentLight: '#fb923c', accentDark: '#ea580c',
  success: '#22c55e', error: '#ef4444', earth: '#f97316',
  white: '#ffffff', black: '#000000',
  textPrimary: '#f0fdf4', textSecondary: '#bbf7d0',
  textMuted: '#6b7280', textGreen: '#86efac', textOrange: '#fb923c',
  border: 'rgba(22,163,74,0.15)', borderLight: 'rgba(22,163,74,0.25)',
  borderMuted: 'rgba(255,255,255,0.06)', borderOrange: 'rgba(249,115,22,0.3)',
};

export type ColorScheme = typeof LightColors;
export let Colors: ColorScheme = LightColors;

export function setColorScheme(isDark: boolean) {
  Colors = isDark ? DarkColors : LightColors;
}

export const Typography = {
  xs: 11, sm: 13, base: 15, lg: 17, xl: 20,
  '2xl': 24, '3xl': 30, '4xl': 36,
};
export const Spacing = {
  xs: 4, sm: 8, md: 12, base: 16, lg: 20, xl: 24,
  '2xl': 32, '3xl': 40,
};
export const Radius = {
  sm: 6, md: 10, lg: 14, xl: 18, '2xl': 24, full: 999,
};