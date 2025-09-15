import React from 'react';
import { style } from '@vanilla-extract/css';
import { useTheme, themeVars } from '../tokens/vanilla-extract/index';

const container = style({
  display: 'flex',
  alignItems: 'center',
  gap: themeVars.spacing.base,
  padding: themeVars.spacing.base,
  backgroundColor: themeVars.color.surface,
  borderRadius: themeVars.borderRadius.large,
  border: '1px solid #e2e8f0',
  boxShadow: themeVars.shadow.small,
});

const select = style({
  backgroundColor: themeVars.color.surfaceVariant,
  color: themeVars.color.onSurface,
  border: '1px solid #e2e8f0',
  borderRadius: themeVars.borderRadius.medium,
  padding: '8px 12px',
  fontSize: themeVars.typography.body.fontSize,
  cursor: 'pointer',
  minWidth: '180px',
});

const toggleButton = style({
  backgroundColor: themeVars.color.primary[500],
  color: themeVars.color.onPrimary,
  border: 'none',
  borderRadius: themeVars.borderRadius.medium,
  padding: themeVars.spacing.small,
  fontSize: '18px',
  cursor: 'pointer',
  minWidth: '44px',
  height: '44px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  
  ':hover': {
    backgroundColor: themeVars.color.primary[600],
  }
});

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
    <div className={container}>
      <span style={{ fontSize: themeVars.typography.body.fontSize, fontWeight: '500' }}>
        🎨 테마
      </span>
      
      <select 
        value={currentTheme} 
        onChange={(e) => setTheme(e.target.value as any)}
        className={select}
      >
        {availableThemes.map(theme => (
          <option key={theme} value={theme}>
            {getDisplayName(theme)}
          </option>
        ))}
      </select>
      
      <button 
        onClick={handleQuickToggle}
        className={toggleButton}
        title={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
      >
        {isDark ? '☀️' : '🌙'}
      </button>
    </div>
  );
};