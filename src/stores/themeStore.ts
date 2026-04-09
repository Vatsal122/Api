import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const THEMES = [
  { id: 'light', name: 'Light', emoji: '☀️' },
  { id: 'dark', name: 'Dark', emoji: '🌑' },
  { id: 'tokyo-night', name: 'Tokyo Night', emoji: '🌃' },
  { id: 'nord', name: 'Nord', emoji: '❄️' },
  { id: 'mint', name: 'Mint', emoji: '🌿' },
  { id: 'coral', name: 'Coral', emoji: '🪸' },
  { id: 'slate', name: 'Slate', emoji: '🪨' },
  { id: 'sky', name: 'Sky', emoji: '🌤️' },
  { id: 'lavender', name: 'Lavender', emoji: '💜' },
  { id: 'mocha', name: 'Mocha', emoji: '☕' },
] as const;

export type ThemeId = typeof THEMES[number]['id'];

interface ThemeStore {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'light',
      setTheme: (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        set({ theme });
      },
    }),
    { name: 'odnix-theme' }
  )
);
