import React from 'react';
import { useTheme } from '../tokens/vanilla-extract/index';
import { Card } from './Card';
import * as styles from './ThemeShowcase.css';

export const ThemeShowcase: React.FC = () => {
  const { isDark, isCondensed } = useTheme();

  return (
    <div className={styles.showcaseGrid}>
      <Card title="🎨 브랜드 컬러 시스템">
        <div className={styles.brandShowcase}>
          {isDark ? '🌙' : '☀️'} {isCondensed ? 'Condensed' : 'Default'} Theme
        </div>

        <div className={styles.buttonGroup}>
          <button className={styles.demoButton}>Primary Button</button>
          <button className={styles.secondaryButton}>Secondary Button</button>
        </div>

        <div className={styles.tokenDisplay}>
          <div>🎯 사용된 Semantic 토큰들:</div>
          <div>• container.brand.primary</div>
          <div>• container.brand.primaryHigh</div>
          <div>• text.base.white</div>
          <div>• border.brand.primary</div>
        </div>
      </Card>

      <Card title="📝 타이포그래피 스케일">
        <div>
          <h1 className={styles.displayLarge}>
            Display Large {isCondensed ? '(32px)' : '(36px)'}
          </h1>
          <h2 className={styles.titleLarge}>
            Title Large {isCondensed ? '(20px)' : '(24px)'}
          </h2>
          <p className={styles.bodyText}>
            Body Base {isCondensed ? '(14px)' : '(16px)'}
          </p>
          <small className={styles.smallText}>
            Body Small {isCondensed ? '(12px)' : '(14px)'}
          </small>
        </div>

        <div className={`${styles.tokenDisplay} ${styles.tokenDisplayMargin}`}>
          <div>📏 Typography 토큰들:</div>
          <div>• typography.display.large</div>
          <div>• typography.title.large</div>
          <div>• typography.body.base</div>
          <div>• typography.body.small</div>
        </div>
      </Card>

      <Card title="🎭 상태별 컨테이너">
        <div className={styles.containerDemo}>
          <div className={styles.primaryLowContainer}>
            🔅 Primary Low Container
          </div>

          <div className={styles.primaryContainer}>
            🎯 Primary Container
          </div>

          <div className={styles.primaryHighContainer}>
            🔥 Primary High Container
          </div>
        </div>

        <div className={`${styles.tokenDisplay} ${styles.tokenDisplayMargin}`}>
          <div>📦 Container 토큰들:</div>
          <div>• container.brand.primaryLow</div>
          <div>• container.brand.primary</div>
          <div>• container.brand.primaryHigh</div>
        </div>
      </Card>

      <Card title="🎨 아이콘 & 텍스트">
        <div className={styles.iconGrid}>
          <div className={styles.iconItem}>
            <span className={styles.iconSymbol}>🏠</span>
            <span className={styles.iconLabel}>Home</span>
          </div>
          <div className={styles.iconItem}>
            <span className={styles.iconSymbol}>⚙️</span>
            <span className={styles.iconLabel}>Settings</span>
          </div>
          <div className={styles.iconItem}>
            <span className={styles.iconSymbol}>👤</span>
            <span className={styles.iconLabel}>Profile</span>
          </div>
          <div className={styles.iconItem}>
            <span className={styles.iconSymbol}>📊</span>
            <span className={styles.iconLabel}>Analytics</span>
          </div>
        </div>

        <div className={`${styles.tokenDisplay} ${styles.tokenDisplayMargin}`}>
          <div>🎨 Icon & Text 토큰들:</div>
          <div>• icon.brand.primary</div>
          <div>• text.base.secondary</div>
          <div>• background.base.high</div>
          <div>• border.base.secondary</div>
        </div>
      </Card>
    </div>
  );
};