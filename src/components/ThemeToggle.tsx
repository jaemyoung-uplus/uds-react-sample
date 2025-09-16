import React from 'react';
import { useTheme } from '../tokens/vanilla-extract/index';
import * as styles from './ThemeToggle.css';

export const ThemeToggle: React.FC = () => {
  const { currentTheme, setTheme, availableThemes, isDark } = useTheme();
  
  const getDisplayName = (theme: string) => {
    return theme
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const handleQuickToggle = () => {
    const oppositeTheme = availableThemes.find(t => 
      t.includes(isDark ? 'light' : 'dark')
    );
    if (oppositeTheme) {
      setTheme(oppositeTheme);
    }
  };

  return (
    <div className={styles.container}>
      <span className={styles.label}>
        🎨 테마
      </span>

      <select
        value={currentTheme}
        onChange={(e) => setTheme(e.target.value as any)}
        className={styles.select}
      >
        {availableThemes.map(theme => (
          <option key={theme} value={theme}>
            {getDisplayName(theme)}
          </option>
        ))}
      </select>

      <button
        onClick={handleQuickToggle}
        className={styles.toggleButton}
        title={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
      >
        {isDark ? '☀️' : '🌙'}
      </button>
    </div>
  );
};