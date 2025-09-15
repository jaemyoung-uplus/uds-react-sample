import { globalStyle } from '@vanilla-extract/css';
import { themeVars } from '../tokens/vanilla-extract';

// 🎯 글로벌 리셋 및 기본 스타일
globalStyle('*', {
  margin: 0,
  padding: 0,
  boxSizing: 'border-box',
});

globalStyle('html, body', {
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
  fontSize: themeVars.typography.body.fontSize,
  lineHeight: themeVars.typography.body.lineHeight,
  backgroundColor: themeVars.color.background,
  color: themeVars.color.onBackground,
  transition: 'background-color 0.3s ease, color 0.3s ease',
});

globalStyle('#root', {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
});

// 🎯 기본 요소 스타일링
globalStyle('h1, h2, h3, h4, h5, h6', {
  color: themeVars.color.onBackground,
  fontWeight: themeVars.typography.heading1.fontWeight,
});

globalStyle('a', {
  color: themeVars.color.primary.500,
  textDecoration: 'none',
  
  ':hover': {
    textDecoration: 'underline',
  }
});

globalStyle('button', {
  fontFamily: 'inherit',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  
  ':focus': {
    outline: `2px solid ${themeVars.color.primary.300}`,
    outlineOffset: '2px',
  }
});

// 🎯 스크롤바 스타일링 (다크 테마 대응)
globalStyle('::-webkit-scrollbar', {
  width: '8px',
  height: '8px',
});

globalStyle('::-webkit-scrollbar-track', {
  backgroundColor: themeVars.color.surfaceVariant,
});

globalStyle('::-webkit-scrollbar-thumb', {
  backgroundColor: themeVars.color.outline,
  borderRadius: themeVars.borderRadius.small,
  
  ':hover': {
    backgroundColor: themeVars.color.primary.400,
  }
});