import React from 'react';
import { style } from '@vanilla-extract/css';
import { useTheme, themeVars } from '../tokens/vanilla-extract';

const toggleContainer = style({
  display: 'flex',
  alignItems: 'center',
  gap: themeVars.spacing.base,
  padding: themeVars.spacing.base,
  backgroundColor: themeVars.color.surface,
  borderRadius: themeVars.borderRadius.large,
  border: `1px solid ${themeVars.color.outline}`,
  boxShadow: themeVars.shadow.small,
});

const selectStyle = style({
  backgroundColor: themeVars.color.surfaceVariant,
  color: themeVars.color.onSurface,
  border: `1px solid ${themeVars.color.outline}`,
  borderRadius: themeVars.borderRadius.medium,
  padding: `${themeVars.spacing.small} ${themeVars.spacing.base}`,
  fontSize: themeVars.typography.body.fontSize,
  cursor: 'pointer',
  minWidth: '180px',
  
  ':focus': {
    outline: `2px solid ${themeVars.color.primary.300}`,
    outlineOffset: '2px',
  }
});

const toggleButton = style({
  backgroundColor: themeVars.color.primary.500,
  color: themeVars.color.onPrimary,
  border: 'none',
  borderRadius: themeVars.borderRadius.medium,
  padding: themeVars.spacing.small,
  fontSize: '18px',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  minWidth: '44px',
  height: '44px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  
  ':hover': {
    backgroundColor: themeVars.color.primary.600,
    transform: 'scale(1.05)',
  },
  
  ':active': {
    transform: 'scale(0.95)',
  }
});

const label = style({
  fontSize: themeVars.typography.body.fontSize,
  fontWeight: '500',
  color: themeVars.color.onSurface,
});

export const ThemeToggle: React.FC = () => {
  const { currentTheme, setTheme, availableThemes, isDark } = useTheme();
  
  const getThemeDisplayName = (theme: string) => {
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
    <div className={toggleContainer}>
      <span className={label}>🎨 테마</span>
      
      {/* 🎯 전체 테마 선택 드롭다운 */}
      <select 
        value={currentTheme} 
        onChange={(e) => setTheme(e.target.value as any)}
        className={selectStyle}
        title="테마 선택"
      >
        {availableThemes.map(theme => (
          <option key={theme} value={theme}>
            {getThemeDisplayName(theme)}
          </option>
        ))}
      </select>
      
      {/* 🌙 다크모드 빠른 토글 */}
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