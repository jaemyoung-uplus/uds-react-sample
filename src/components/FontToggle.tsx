import React from 'react';
import { useTheme } from '../tokens/vanilla-extract/index';
import * as styles from './FontToggle.css';

export const FontToggle: React.FC = () => {
  const { isCondensed, toggleFontStyle } = useTheme();

  return (
    <div className={styles.container}>
      <span className={styles.label}>
        🔤 폰트
      </span>

      <button
        onClick={toggleFontStyle}
        className={styles.toggleButton}
        title={isCondensed ? 'Default 폰트로 전환' : 'Condensed 폰트로 전환'}
      >
        {isCondensed ? 'Condensed' : 'Default'}
      </button>
    </div>
  );
};