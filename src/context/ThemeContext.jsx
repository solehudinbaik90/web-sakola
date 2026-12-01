import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { defaultTheme, fonts, radius } from '../data/themeOptions';

const THEME_KEY = 'zekolla_theme';
const DARK_KEY = 'zekolla_dark';

const ThemeContext = createContext(null);

function readSettings() {
  try {
    return { ...defaultTheme, ...JSON.parse(localStorage.getItem(THEME_KEY) || '{}') };
  } catch {
    return { ...defaultTheme };
  }
}

function readDark() {
  try {
    return localStorage.getItem(DARK_KEY) === '1';
  } catch {
    return false;
  }
}

/** Muat Google Font secara dinamis saat dipilih di panel tema */
function ensureFontLoaded(fontValue) {
  const font = fonts.find((f) => f.value === fontValue);
  if (!font || font.label === 'Inter') return;
  const id = `gfont-${font.label.replace(/\s+/g, '-').toLowerCase()}`;
  if (document.getElementById(id)) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${font.google}&display=swap`;
  document.head.appendChild(link);
}

export function ThemeProvider({ children }) {
  const [settings, setSettings] = useState(readSettings);
  const [dark, setDark] = useState(readDark);
  const [panelOpen, setPanelOpen] = useState(false);

  // Terapkan pengaturan warna, sudut, dan font ke dokumen
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color1', settings.color1);
    root.style.setProperty('--color2', settings.color2);
    root.style.setProperty('--bradius', radius[settings.corner] ?? radius.round);
    ensureFontLoaded(settings.font);
    document.body.style.fontFamily = settings.font;
    try {
      localStorage.setItem(THEME_KEY, JSON.stringify(settings));
    } catch {
      /* penyimpanan tidak tersedia */
    }
  }, [settings]);

  // Terapkan mode gelap/terang
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    try {
      localStorage.setItem(DARK_KEY, dark ? '1' : '0');
    } catch {
      /* penyimpanan tidak tersedia */
    }
  }, [dark]);

  const update = useCallback((patch) => setSettings((s) => ({ ...s, ...patch })), []);
  const toggleDark = useCallback(() => setDark((d) => !d), []);
  const togglePanel = useCallback(() => setPanelOpen((o) => !o), []);
  const resetTheme = useCallback(() => setSettings({ ...defaultTheme }), []);

  const value = useMemo(
    () => ({ settings, update, dark, toggleDark, panelOpen, togglePanel, resetTheme }),
    [settings, update, dark, toggleDark, panelOpen, togglePanel, resetTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme harus dipakai di dalam <ThemeProvider>');
  return ctx;
}
