/**
 * 🚀 UDS Design Tokens - All-in-One Vanilla Extract Integration
 * Generated: 2025-09-15T08:00:00.000Z
 * Themes: light-default-base, dark-default-base
 */

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { createThemeContract, createTheme, assignInlineVars } from '@vanilla-extract/css';

// 🎯 테마 타입 정의
export type ThemeName = 'light-default-base' | 'dark-default-base';

// 🎯 테마 contract (모든 토큰 구조)
export const themeContract = createThemeContract({
  color: {
    primary: {
      50: null,
      100: null,
      200: null,
      300: null,
      400: null,
      500: null,
      600: null,
      700: null,
      800: null,
      900: null,
    },
    surface: null,
    onSurface: null,
    background: null,
    onBackground: null,
    outline: null,
    surfaceVariant: null,
    onSurfaceVariant: null,
    error: null,
    onError: null,
    warning: null,
    onWarning: null,
    success: null,
    onSuccess: null,
    info: null,
    onInfo: null,
  },
  spacing: {
    xs: null,
    small: null,
    base: null,
    large: null,
    xl: null,
    xxl: null,
  },
  borderRadius: {
    small: null,
    medium: null,
    large: null,
    xl: null,
  },
  shadow: {
    small: null,
    medium: null,
    large: null,
  },
  typography: {
    heading1: {
      fontSize: null,
      fontWeight: null,
      lineHeight: null,
    },
    heading2: {
      fontSize: null,
      fontWeight: null,
      lineHeight: null,
    },
    body: {
      fontSize: null,
      fontWeight: null,
      lineHeight: null,
    },
    caption: {
      fontSize: null,
      fontWeight: null,
      lineHeight: null,
    },
  },
});

// 🎯 라이트 테마 구현
export const lightDefaultBaseTheme = {
  color: {
    primary: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    },
    surface: '#ffffff',
    onSurface: '#0f172a',
    background: '#f8fafc',
    onBackground: '#0f172a',
    outline: '#e2e8f0',
    surfaceVariant: '#f1f5f9',
    onSurfaceVariant: '#475569',
    error: '#ef4444',
    onError: '#ffffff',
    warning: '#f59e0b',
    onWarning: '#ffffff',
    success: '#10b981',
    onSuccess: '#ffffff',
    info: '#3b82f6',
    onInfo: '#ffffff',
  },
  spacing: {
    xs: '4px',
    small: '8px',
    base: '16px',
    large: '24px',
    xl: '32px',
    xxl: '48px',
  },
  borderRadius: {
    small: '4px',
    medium: '8px',
    large: '12px',
    xl: '16px',
  },
  shadow: {
    small: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    medium: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    large: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  },
  typography: {
    heading1: {
      fontSize: '36px',
      fontWeight: '700',
      lineHeight: '1.2',
    },
    heading2: {
      fontSize: '30px',
      fontWeight: '600',
      lineHeight: '1.3',
    },
    body: {
      fontSize: '16px',
      fontWeight: '400',
      lineHeight: '1.5',
    },
    caption: {
      fontSize: '14px',
      fontWeight: '400',
      lineHeight: '1.4',
    },
  },
};

// 🎯 다크 테마 구현
export const darkDefaultBaseTheme = {
  color: {
    primary: {
      50: '#0f172a',
      100: '#1e293b',
      200: '#334155',
      300: '#475569',
      400: '#64748b',
      500: '#94a3b8',
      600: '#cbd5e1',
      700: '#e2e8f0',
      800: '#f1f5f9',
      900: '#f8fafc',
    },
    surface: '#1e293b',
    onSurface: '#f8fafc',
    background: '#0f172a',
    onBackground: '#f8fafc',
    outline: '#334155',
    surfaceVariant: '#334155',
    onSurfaceVariant: '#cbd5e1',
    error: '#ef4444',
    onError: '#ffffff',
    warning: '#f59e0b',
    onWarning: '#ffffff',
    success: '#10b981',
    onSuccess: '#ffffff',
    info: '#3b82f6',
    onInfo: '#ffffff',
  },
  spacing: {
    xs: '4px',
    small: '8px',
    base: '16px',
    large: '24px',
    xl: '32px',
    xxl: '48px',
  },
  borderRadius: {
    small: '4px',
    medium: '8px',
    large: '12px',
    xl: '16px',
  },
  shadow: {
    small: '0 1px 2px 0 rgb(255 255 255 / 0.05)',
    medium: '0 4px 6px -1px rgb(255 255 255 / 0.1), 0 2px 4px -2px rgb(255 255 255 / 0.1)',
    large: '0 10px 15px -3px rgb(255 255 255 / 0.1), 0 4px 6px -4px rgb(255 255 255 / 0.1)',
  },
  typography: {
    heading1: {
      fontSize: '36px',
      fontWeight: '700',
      lineHeight: '1.2',
    },
    heading2: {
      fontSize: '30px',
      fontWeight: '600',
      lineHeight: '1.3',
    },
    body: {
      fontSize: '16px',
      fontWeight: '400',
      lineHeight: '1.5',
    },
    caption: {
      fontSize: '14px',
      fontWeight: '400',
      lineHeight: '1.4',
    },
  },
};

// 🎯 기본 테마 클래스
export const [themeClass, themeVars] = createTheme(themeContract, lightDefaultBaseTheme);

// 🎯 테마 컨텍스트
interface ThemeContextValue {
  currentTheme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  availableThemes: ThemeName[];
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

// 🎯 통합 테마 매핑
const themeImplementations = {
  'light-default-base': lightDefaultBaseTheme,
  'dark-default-base': darkDefaultBaseTheme,
};

// 🚀 ThemeProvider 컴포넌트
export const ThemeProvider: React.FC<{
  defaultTheme?: ThemeName;
  children: ReactNode;
}> = ({ defaultTheme = 'light-default-base', children }) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>(defaultTheme);
  
  const isDark = currentTheme.includes('dark');
  const availableThemes: ThemeName[] = ['light-default-base', 'dark-default-base'];
  
  // 현재 테마의 CSS 변수 적용
  useEffect(() => {
    const themeVars = themeImplementations[currentTheme];
    const inlineVars = assignInlineVars(themeContract, themeVars);
    
    // document.documentElement에 CSS 변수 적용
    Object.entries(inlineVars).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value);
    });
    
    // 테마 클래스도 적용
    document.documentElement.className = themeClass;
    document.documentElement.setAttribute('data-theme', currentTheme);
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

// 🎯 useTheme 훅
export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// 🎯 편의 함수들
export const getThemeVars = (themeName: ThemeName) => themeImplementations[themeName];
export const applyTheme = (themeName: ThemeName) => assignInlineVars(themeContract, getThemeVars(themeName));

// 🎯 테마 전환 유틸리티
export const createThemeToggle = (themes: ThemeName[]) => {
  let currentIndex = 0;
  return () => {
    currentIndex = (currentIndex + 1) % themes.length;
    return themes[currentIndex];
  };
};

// 🎯 다크모드 감지
export const isDarkTheme = (themeName: ThemeName) => themeName.includes('dark');
export const getOppositeTheme = (themeName: ThemeName, availableThemes: ThemeName[]) => {
  const isDark = isDarkTheme(themeName);
  return availableThemes.find(t => isDarkTheme(t) !== isDark) || availableThemes[0];
};

// 🎯 Export all themes for external use
export const allThemes = {
  'light-default-base': lightDefaultBaseTheme,
  'dark-default-base': darkDefaultBaseTheme,
};