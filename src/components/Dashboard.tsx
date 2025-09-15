import React from 'react';
import { style } from '@vanilla-extract/css';
import { useTheme, themeVars } from '../tokens/vanilla-extract/index';
import { ThemeToggle } from './ThemeToggle';

const container = style({
  minHeight: '100vh',
  backgroundColor: themeVars.color.background,
  color: themeVars.color.onBackground,
  padding: themeVars.spacing.large,
});

const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: themeVars.spacing.large,
  paddingBottom: themeVars.spacing.base,
  borderBottom: '1px solid #e2e8f0',
});

const title = style({
  fontSize: themeVars.typography.heading1.fontSize,
  fontWeight: themeVars.typography.heading1.fontWeight,
  color: themeVars.color.primary[500],
  margin: 0,
});

const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: themeVars.spacing.base,
  marginBottom: themeVars.spacing.large,
});

const card = style({
  backgroundColor: themeVars.color.surface,
  padding: themeVars.spacing.large,
  borderRadius: themeVars.borderRadius.large,
  boxShadow: themeVars.shadow.medium,
  border: '1px solid #e2e8f0',
});

const cardTitle = style({
  fontSize: themeVars.typography.heading2.fontSize,
  fontWeight: themeVars.typography.heading2.fontWeight,
  color: themeVars.color.onSurface,
  marginBottom: themeVars.spacing.base,
});

const button = style({
  backgroundColor: themeVars.color.primary[500],
  color: themeVars.color.onPrimary,
  border: 'none',
  padding: '12px 24px',
  borderRadius: themeVars.borderRadius.medium,
  cursor: 'pointer',
  fontSize: themeVars.typography.body.fontSize,
  
  ':hover': {
    backgroundColor: themeVars.color.primary[600],
  }
});

export const Dashboard: React.FC = () => {
  const { currentTheme, isDark } = useTheme();

  return (
    <div className={container}>
      <header className={header}>
        <h1 className={title}>
          🚀 UDS + Vanilla Extract 데모
        </h1>
        <ThemeToggle />
      </header>

      <div className={grid}>
        <div className={card}>
          <h2 className={cardTitle}>🎨 테마 시스템</h2>
          <p style={{ color: themeVars.color.onSurface, marginBottom: themeVars.spacing.base }}>
            현재 테마: <strong>{currentTheme}</strong>
          </p>
          <p style={{ color: themeVars.color.onSurface, marginBottom: themeVars.spacing.base }}>
            모드: {isDark ? '🌙 다크 모드' : '☀️ 라이트 모드'}
          </p>
          <button className={button}>
            테마 자동 적용 버튼
          </button>
        </div>

        <div className={card}>
          <h2 className={cardTitle}>⚡ 성능 최적화</h2>
          <p style={{ color: themeVars.color.onSurface, marginBottom: themeVars.spacing.base }}>
            CSS 변수 기반으로 빠른 테마 전환
          </p>
          <div style={{
            backgroundColor: themeVars.color.primary[100],
            padding: themeVars.spacing.base,
            borderRadius: themeVars.borderRadius.medium,
            color: themeVars.color.primary[700],
          }}>
            이 박스도 테마에 따라 자동 변경됩니다!
          </div>
        </div>

        <div className={card}>
          <h2 className={cardTitle}>🔥 타입 안전성</h2>
          <p style={{ color: themeVars.color.onSurface, marginBottom: themeVars.spacing.base }}>
            모든 토큰이 TypeScript로 자동 완성
          </p>
          <code style={{
            backgroundColor: themeVars.color.surfaceVariant,
            padding: themeVars.spacing.small,
            borderRadius: themeVars.borderRadius.small,
            color: themeVars.color.onSurfaceVariant,
            fontSize: '14px',
          }}>
            themeVars.color.primary[500]
          </code>
        </div>

        <div className={card}>
          <h2 className={cardTitle}>🎯 개발 경험</h2>
          <p style={{ color: themeVars.color.onSurface, marginBottom: themeVars.spacing.base }}>
            하나의 import로 모든 기능 사용
          </p>
          <pre style={{
            backgroundColor: themeVars.color.surfaceVariant,
            padding: themeVars.spacing.base,
            borderRadius: themeVars.borderRadius.medium,
            color: themeVars.color.onSurfaceVariant,
            fontSize: '12px',
            overflow: 'auto',
          }}>
{`import { 
  ThemeProvider, 
  useTheme, 
  themeVars 
} from './tokens/vanilla-extract';`}
          </pre>
        </div>
      </div>

      <div className={card}>
        <h2 className={cardTitle}>🌈 색상 팔레트</h2>
        <p style={{ color: themeVars.color.onSurface, marginBottom: themeVars.spacing.base }}>
          현재 테마의 색상들이 자동으로 표시됩니다
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: themeVars.spacing.small,
        }}>
          {[
            { name: 'Primary', color: themeVars.color.primary[500], text: themeVars.color.onPrimary },
            { name: 'Success', color: themeVars.color.success, text: themeVars.color.onSuccess },
            { name: 'Warning', color: themeVars.color.warning, text: themeVars.color.onWarning },
            { name: 'Error', color: themeVars.color.error, text: themeVars.color.onError },
            { name: 'Info', color: themeVars.color.info, text: themeVars.color.onInfo },
          ].map(item => (
            <div
              key={item.name}
              style={{
                backgroundColor: item.color,
                color: item.text,
                padding: themeVars.spacing.base,
                borderRadius: themeVars.borderRadius.medium,
                textAlign: 'center',
                fontWeight: '600',
                fontSize: themeVars.typography.caption.fontSize,
              }}
            >
              {item.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};