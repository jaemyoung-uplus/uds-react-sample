import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

export type ThemeName = 'light-default-base' | 'dark-default-base';

// 🎯 간단한 토큰 정의 (실제 사용 시에는 UDS 생성기에서 자동 생성)
export const tokens = {
  color: {
    primary: {
      100: 'var(--color-primary-100)',
      500: 'var(--color-primary-500)', 
      600: 'var(--color-primary-600)',
      700: 'var(--color-primary-700)',
    },
    surface: 'var(--color-surface)',
    onSurface: 'var(--color-onSurface)',
    background: 'var(--color-background)',
    onBackground: 'var(--color-onBackground)',
    surfaceVariant: 'var(--color-surfaceVariant)',
    onSurfaceVariant: 'var(--color-onSurfaceVariant)',
    onPrimary: 'var(--color-onPrimary)',
    success: 'var(--color-success)',
    onSuccess: 'var(--color-onSuccess)',
    warning: 'var(--color-warning)',
    onWarning: 'var(--color-onWarning)',
    error: 'var(--color-error)',
    onError: 'var(--color-onError)',
    info: 'var(--color-info)',
    onInfo: 'var(--color-onInfo)',
  },
  spacing: {
    small: 'var(--spacing-small)',
    base: 'var(--spacing-base)',
    large: 'var(--spacing-large)',
  },
  borderRadius: {
    small: 'var(--borderRadius-small)',
    medium: 'var(--borderRadius-medium)',
    large: 'var(--borderRadius-large)',
  },
  shadow: {
    small: 'var(--shadow-small)',
    medium: 'var(--shadow-medium)',
  },
  typography: {
    heading1: {
      fontSize: 'var(--typography-heading1-fontSize)',
      fontWeight: 'var(--typography-heading1-fontWeight)',
    },
    heading2: {
      fontSize: 'var(--typography-heading2-fontSize)',
      fontWeight: 'var(--typography-heading2-fontWeight)',
    },
    body: {
      fontSize: 'var(--typography-body-fontSize)',
    },
    caption: {
      fontSize: 'var(--typography-caption-fontSize)',
    },
  },
};

// themeVars 별칭
export const themeVars = tokens;

// 🎯 테마 데이터
const themes = {
  'light-default-base': {
    '--color-primary-100': '#f1f5f9',
    '--color-primary-500': '#64748b',
    '--color-primary-600': '#475569',
    '--color-primary-700': '#334155',
    '--color-surface': '#ffffff',
    '--color-onSurface': '#0f172a',
    '--color-background': '#f8fafc',
    '--color-onBackground': '#0f172a',
    '--color-surfaceVariant': '#f1f5f9',
    '--color-onSurfaceVariant': '#475569',
    '--color-onPrimary': '#ffffff',
    '--color-success': '#10b981',
    '--color-onSuccess': '#ffffff',
    '--color-warning': '#f59e0b',
    '--color-onWarning': '#ffffff',
    '--color-error': '#ef4444',
    '--color-onError': '#ffffff',
    '--color-info': '#3b82f6',
    '--color-onInfo': '#ffffff',
    '--spacing-small': '8px',
    '--spacing-base': '16px',
    '--spacing-large': '24px',
    '--borderRadius-small': '4px',
    '--borderRadius-medium': '8px',
    '--borderRadius-large': '12px',
    '--shadow-small': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    '--shadow-medium': '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    '--typography-heading1-fontSize': '36px',
    '--typography-heading1-fontWeight': '700',
    '--typography-heading2-fontSize': '24px',
    '--typography-heading2-fontWeight': '600',
    '--typography-body-fontSize': '16px',
    '--typography-caption-fontSize': '14px',
  },
  'dark-default-base': {
    '--color-primary-100': '#334155',
    '--color-primary-500': '#94a3b8',
    '--color-primary-600': '#cbd5e1',
    '--color-primary-700': '#e2e8f0',
    '--color-surface': '#1e293b',
    '--color-onSurface': '#f8fafc',
    '--color-background': '#0f172a',
    '--color-onBackground': '#f8fafc',
    '--color-surfaceVariant': '#334155',
    '--color-onSurfaceVariant': '#cbd5e1',
    '--color-onPrimary': '#0f172a',
    '--color-success': '#10b981',
    '--color-onSuccess': '#ffffff',
    '--color-warning': '#f59e0b',
    '--color-onWarning': '#ffffff',
    '--color-error': '#ef4444',
    '--color-onError': '#ffffff',
    '--color-info': '#3b82f6',
    '--color-onInfo': '#ffffff',
    '--spacing-small': '8px',
    '--spacing-base': '16px',
    '--spacing-large': '24px',
    '--borderRadius-small': '4px',
    '--borderRadius-medium': '8px',
    '--borderRadius-large': '12px',
    '--shadow-small': '0 1px 2px 0 rgb(255 255 255 / 0.05)',
    '--shadow-medium': '0 4px 6px -1px rgb(255 255 255 / 0.1)',
    '--typography-heading1-fontSize': '36px',
    '--typography-heading1-fontWeight': '700',
    '--typography-heading2-fontSize': '24px',
    '--typography-heading2-fontWeight': '600',
    '--typography-body-fontSize': '16px',
    '--typography-caption-fontSize': '14px',
  },
};

interface ThemeContextValue {
  currentTheme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  availableThemes: ThemeName[];
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  defaultTheme?: ThemeName;
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ 
  defaultTheme = 'light-default-base', 
  children 
}) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>(defaultTheme);
  
  const isDark = currentTheme.includes('dark');
  const availableThemes: ThemeName[] = ['light-default-base', 'dark-default-base'];
  
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', currentTheme);
    
    // CSS 변수 적용
    const themeData = themes[currentTheme];
    Object.entries(themeData).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, [currentTheme]);

  const contextValue: ThemeContextValue = {
    currentTheme,
    setTheme: setCurrentTheme,
    availableThemes,
    isDark
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};