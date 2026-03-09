import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface LocaleStore {
  locale: string;
  setLocale: (l: string) => void;
}
export const useLocaleStore = create<LocaleStore>(set => ({
  locale: 'en',
  setLocale: (locale) => {
    set({ locale });
    AsyncStorage.setItem('locale', locale);
  },
}));

interface ThemeStore {
  isDark: boolean;
  toggleTheme: () => void;
}
export const useThemeStore = create<ThemeStore>(set => ({
  isDark: false,
  toggleTheme: () => set(state => {
    const next = !state.isDark;
    AsyncStorage.setItem('theme', next ? 'dark' : 'light');
    return { isDark: next };
  }),
}));

interface NotifStore {
  notifEnabled: boolean;
  toggleNotif: () => void;
}
export const useNotifStore = create<NotifStore>(set => ({
  notifEnabled: true,
  toggleNotif: () => set(state => {
    const next = !state.notifEnabled;
    AsyncStorage.setItem('notif', next ? '1' : '0');
    return { notifEnabled: next };
  }),
}));

interface OfflineStore {
  version: string | null;
  lastSync: string | null;
  localSizeBytes: number;
  setSync: (version: string, sizeBytes: number) => void;
  clearSync: () => void;
}
export const useOfflineStore = create<OfflineStore>(set => ({
  version: null, lastSync: null, localSizeBytes: 0,
  setSync: (version, sizeBytes) => {
    const lastSync = new Date().toISOString();
    set({ version, lastSync, localSizeBytes: sizeBytes });
    AsyncStorage.setItem('offline_version', version);
    AsyncStorage.setItem('offline_sync', lastSync);
  },
  clearSync: () => {
    set({ version: null, lastSync: null, localSizeBytes: 0 });
    AsyncStorage.removeItem('offline_version');
    AsyncStorage.removeItem('offline_sync');
  },
}));