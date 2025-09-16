import React from 'react';
import { useTheme } from '../tokens/vanilla-extract/index';
import * as styles from './LiveThemeDemo.css';

export const LiveThemeDemo: React.FC = () => {
  const { currentTheme, isDark, isCondensed } = useTheme();

  return (
    <div className={styles.liveDemo}>
      <h3 className={styles.demoTitle}>
        ⚡ 실시간 테마 전환 데모
      </h3>

      <p className={styles.demoText}>
        테마를 변경하면 모든 컴포넌트가 즉시 업데이트됩니다.
        {isDark ? '다크 모드' : '라이트 모드'}에서
        {isCondensed ? '압축된' : '기본'} 폰트 크기로 표시되고 있습니다.
      </p>

      <div className={styles.animatedBox}>
        🎨 {currentTheme} 활성화!
      </div>

      <div className={styles.tokenSection}>
        <div className={styles.tokenLabel}>
          🔧 현재 사용 중인 Semantic 토큰들:
        </div>
        <div>
          <span className={styles.tokenPath}>container.brand.primary</span>
          <span className={styles.tokenPath}>text.base.white</span>
          <span className={styles.tokenPath}>background.base.high</span>
          <span className={styles.tokenPath}>border.brand.primary</span>
          <span className={styles.tokenPath}>typography.title.large</span>
          <span className={styles.tokenPath}>layout.spacing.gap16</span>
        </div>
      </div>
    </div>
  );
};