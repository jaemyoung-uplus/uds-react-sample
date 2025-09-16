import React from 'react';
import { useTheme, themeVars } from '../tokens/vanilla-extract/index';
import * as styles from './ColorPalette.css';

interface ColorItem {
  name: string;
  color: string;
  text: string;
  description: string;
}

interface ColorPaletteProps {
  colors?: ColorItem[];
}

export const ColorPalette: React.FC<ColorPaletteProps> = ({ colors }) => {
  const { isDark, isCondensed, currentTheme } = useTheme();

  // 실제 themeVars CSS 변수 토큰을 직접 사용 - 테마 변경 시 자동 업데이트
  const semanticColors = [
    {
      name: 'Primary',
      color: themeVars.container.brand.primary,
      text: themeVars.text.base.white,
      description: 'container.brand.primary'
    },
    {
      name: 'Primary High',
      color: themeVars.container.brand.primaryHigh,
      text: themeVars.text.base.white,
      description: 'container.brand.primaryHigh'
    },
    {
      name: 'Primary Low',
      color: themeVars.container.brand.primaryLow,
      text: themeVars.text.brand.primary,
      description: 'container.brand.primaryLow'
    },
    {
      name: 'Surface',
      color: themeVars.background.base.high,
      text: themeVars.text.base.primary,
      description: 'background.base.high'
    },
    {
      name: 'Background',
      color: themeVars.background.base.low,
      text: themeVars.text.base.primary,
      description: 'background.base.low'
    },
    {
      name: 'Text on Surface',
      color: themeVars.text.base.primary,
      text: themeVars.background.base.high,
      description: 'text.base.primary'
    },
  ];

  const colorsToShow = colors || semanticColors;

  return (
    <>
      <div className={styles.themeStatus}>
        🎨 {currentTheme} 테마 ({isDark ? '다크' : '라이트'} + {isCondensed ? '압축' : '기본'})
      </div>

      <div className={styles.colorGrid}>
        {colorsToShow.map(item => (
          <div
            key={item.name}
            className={styles.colorItem}
            style={{
              backgroundColor: item.color,
              color: item.text,
            }}
            title={`토큰: ${item.description} | 테마: ${currentTheme}`}
          >
            <div className={styles.colorName}>
              {item.name}
            </div>
            <div className={styles.colorDescription}>
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};