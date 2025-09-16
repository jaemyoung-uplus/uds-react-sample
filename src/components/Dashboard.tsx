import React from 'react';
import { ThemeToggle } from './ThemeToggle';
import { FontToggle } from './FontToggle';
import { Card } from './Card';
import { ColorPalette } from './ColorPalette';
import { ThemeShowcase } from './ThemeShowcase';
import { LiveThemeDemo } from './LiveThemeDemo';
import { ThemeInfo, PerformanceDemo, TypeSafetyDemo, DeveloperExperience } from './ThemeInfo';
import * as styles from './Dashboard.css';

export const Dashboard: React.FC = () => {

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          🚀 UDS + Vanilla Extract 데모
        </h1>
        <div className={styles.headerControls}>
          <FontToggle />
          <ThemeToggle />
        </div>
      </header>

      <ThemeShowcase />

      <LiveThemeDemo />

      <div className={styles.grid}>
        <Card title="🎨 테마 시스템 제어">
          <ThemeInfo />
        </Card>

        <Card title="⚡ 성능 최적화">
          <PerformanceDemo />
        </Card>

        <Card title="🔥 타입 안전성">
          <TypeSafetyDemo />
        </Card>

        <Card title="🎯 개발 경험">
          <DeveloperExperience />
        </Card>
      </div>

      <Card title="🌈 색상 팔레트">
        <p className={styles.cardDescription}>
          현재 테마의 색상들이 자동으로 표시됩니다
        </p>
        <ColorPalette />
      </Card>
    </div>
  );
};