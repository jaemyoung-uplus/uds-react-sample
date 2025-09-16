import React from 'react';
import { useTheme } from '../tokens/vanilla-extract/index';
import * as styles from './ThemeInfo.css';

export const ThemeInfo: React.FC = () => {
  const { currentTheme, isDark, isCondensed, toggleColorMode, toggleFontStyle } = useTheme();

  return (
    <>
      <p className={styles.text}>
        현재 테마: <strong className={styles.themeLabel}>{currentTheme}</strong>
      </p>
      <p className={styles.text}>
        모드: {isDark ? '🌙 다크 모드' : '☀️ 라이트 모드'}
      </p>
      <p className={styles.text}>
        폰트: {isCondensed ? '🔤 Condensed' : '📝 Default'}
      </p>

      <div className={styles.buttonContainer}>
        <button
          className={`${styles.button} ${styles.flexButton}`}
          onClick={toggleColorMode}
        >
          {isDark ? '☀️ 라이트' : '🌙 다크'} 전환
        </button>
        <button
          className={styles.secondaryThemeButton}
          onClick={toggleFontStyle}
        >
          {isCondensed ? '📝 기본' : '🔤 압축'} 폰트
        </button>
      </div>

      <div className={`${styles.codeBlock} ${styles.codeBlockMargin}`}>
        <div>🎯 적용된 CSS 변수들:</div>
        <div>--container-brand-primary</div>
        <div>--text-base-primary</div>
        <div>--background-base-{isDark ? 'low' : 'high'}</div>
      </div>
    </>
  );
};

export const PerformanceDemo: React.FC = () => {
  return (
    <>
      <p className={styles.text}>
        CSS 변수 기반으로 빠른 테마 전환
      </p>
      <div className={styles.highlightBox}>
        이 박스도 테마에 따라 자동 변경됩니다!
      </div>
    </>
  );
};

export const TypeSafetyDemo: React.FC = () => {
  return (
    <>
      <p className={styles.text}>
        모든 토큰이 TypeScript로 자동 완성
      </p>
      <code className={styles.codeBlock}>
        themeVars.color.primary[500]
      </code>
    </>
  );
};

export const DeveloperExperience: React.FC = () => {
  return (
    <>
      <p className={styles.text}>
        Semantic 토큰으로 직관적인 개발 경험
      </p>
      <pre className={styles.preBlock}>
{`// 🎨 Semantic 토큰 사용 (권장)
backgroundColor: themeVars.container.brand.primary
color: themeVars.text.base.white
borderColor: themeVars.border.brand.primary
fontSize: themeVars.typography.title.large
padding: themeVars.layout.spacing.gap16

// 🔧 Primitive 토큰 (고급 사용)
color: primitives.color.magenta.light[300]
fontSize: primitives.size[16] + 'px'`}
      </pre>
    </>
  );
};