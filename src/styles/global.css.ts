import { globalStyle } from '@vanilla-extract/css';

// 🎯 글로벌 리셋 및 기본 스타일
globalStyle('*', {
  margin: 0,
  padding: 0,
  boxSizing: 'border-box',
});

globalStyle('html, body', {
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
  fontSize: '16px',
  lineHeight: '1.5',
  transition: 'background-color 0.4s cubic-bezier(0.4, 0, 0.2, 1), color 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
});

globalStyle('#root', {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
});

globalStyle('button', {
  fontFamily: 'inherit',
  cursor: 'pointer',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
});

// 모든 요소에 부드러운 테마 전환 적용
globalStyle('*', {
  transition: 'background-color 0.4s cubic-bezier(0.4, 0, 0.2, 1), color 0.4s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
});

globalStyle('::-webkit-scrollbar', {
  width: '8px',
  height: '8px',
});

globalStyle('::-webkit-scrollbar-track', {
  backgroundColor: '#f1f5f9',
});

globalStyle('::-webkit-scrollbar-thumb', {
  backgroundColor: '#cbd5e1',
  borderRadius: '4px',
});