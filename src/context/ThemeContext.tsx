import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeMode = 'default' | 'dark-mode';

export interface ThemeOption {
  id: ThemeMode;
  label: string;
  shortLabel: string;
  description: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'default',
    label: 'Standard Brand Theme',
    shortLabel: 'Light',
    description: 'Original crisp design layout',
  },
  {
    id: 'dark-mode',
    label: 'Full Dark Mode',
    shortLabel: 'Dark',
    description: 'Sleek dark theme canvas',
  },
];

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  activeOption: ThemeOption;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('whizway_theme') as ThemeMode;
      if (saved === 'dark-mode') {
        return 'dark-mode';
      }
    }
    return 'default';
  });

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    if (typeof window !== 'undefined') {
      localStorage.setItem('whizway_theme', mode);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'default' ? 'dark-mode' : 'default');
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-bw-contrast', 'theme-eye-care', 'theme-dark-mode');
    if (theme === 'dark-mode') {
      root.classList.add('theme-dark-mode');
    }
  }, [theme]);

  const activeOption = THEME_OPTIONS.find((opt) => opt.id === theme) || THEME_OPTIONS[0];

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, activeOption }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

