import React from 'react';
import { style, styleVariants } from '@vanilla-extract/css';
import { useTheme, themeVars } from '../tokens/vanilla-extract';
import { ThemeToggle } from './ThemeToggle';
import { StatCard } from './StatCard';
import { ProductCard } from './ProductCard';

// 🎨 대시보드 레이아웃 스타일
const dashboardLayout = style({
  display: 'grid',
  gridTemplateColumns: '280px 1fr',
  gridTemplateRows: 'auto 1fr',
  minHeight: '100vh',
  backgroundColor: themeVars.color.background,
  color: themeVars.color.onBackground,
});

const sidebar = style({
  gridRow: '1 / 3',
  backgroundColor: themeVars.color.surface,
  borderRight: `1px solid ${themeVars.color.outline}`,
  padding: themeVars.spacing.large,
  display: 'flex',
  flexDirection: 'column',
  gap: themeVars.spacing.base,
});

const header = style({
  gridColumn: '2',
  backgroundColor: themeVars.color.surfaceVariant,
  borderBottom: `1px solid ${themeVars.color.outline}`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: `${themeVars.spacing.base} ${themeVars.spacing.large}`,
});

const main = style({
  gridColumn: '2',
  gridRow: '2',
  padding: themeVars.spacing.large,
  overflow: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: themeVars.spacing.large,
});

const logo = style({
  fontSize: themeVars.typography.heading2.fontSize,
  fontWeight: themeVars.typography.heading2.fontWeight,
  color: themeVars.color.primary.500,
  marginBottom: themeVars.spacing.base,
});

const navList = style({
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
  gap: themeVars.spacing.small,
});

const navItem = style({
  padding: themeVars.spacing.small,
  borderRadius: themeVars.borderRadius.medium,
  color: themeVars.color.onSurface,
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  
  ':hover': {
    backgroundColor: themeVars.color.primary.100,
    color: themeVars.color.primary.700,
  },
  
  selectors: {
    '&[data-active="true"]': {
      backgroundColor: themeVars.color.primary.500,
      color: themeVars.color.onPrimary,
    }
  }
});

const statsGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: themeVars.spacing.base,
});

const productsGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: themeVars.spacing.base,
});

const sectionTitle = style({
  fontSize: themeVars.typography.heading2.fontSize,
  fontWeight: themeVars.typography.heading2.fontWeight,
  color: themeVars.color.onBackground,
  marginBottom: themeVars.spacing.base,
});

// 🚀 대시보드 컴포넌트
export const Dashboard: React.FC = () => {
  const { currentTheme, isDark } = useTheme();
  const [activeNav, setActiveNav] = React.useState('dashboard');
  
  const stats = [
    { label: '총 사용자', value: '1,234', trend: '+12%', status: 'success' as const },
    { label: '활성 세션', value: '89', trend: '+5%', status: 'info' as const },
    { label: '오류율', value: '0.1%', trend: '-2%', status: 'success' as const },
    { label: '서버 상태', value: '정상', trend: '99.9%', status: 'success' as const }
  ];

  const products = [
    {
      id: 1,
      title: 'UDS Design System',
      description: 'All-in-One 토큰 시스템으로 일관된 디자인 구현',
      price: 'Free',
      image: '🎨',
      status: 'active' as const
    },
    {
      id: 2,
      title: 'Vanilla Extract Tokens',
      description: 'React 프로젝트를 위한 타입 안전한 CSS-in-JS',
      price: 'Free',
      image: '⚡',
      status: 'active' as const
    },
    {
      id: 3,
      title: 'Web CSS Theme Manager',
      description: '모든 프레임워크에서 사용 가능한 테마 시스템',
      price: 'Free',
      image: '🌐',
      status: 'coming-soon' as const
    }
  ];

  const navItems = [
    { id: 'dashboard', label: '📊 대시보드', active: true },
    { id: 'components', label: '🎨 컴포넌트', active: false },
    { id: 'tokens', label: '🎯 토큰', active: false },
    { id: 'themes', label: '🌙 테마', active: false },
    { id: 'settings', label: '⚙️ 설정', active: false },
  ];

  return (
    <div className={dashboardLayout}>
      {/* 🎨 사이드바 */}
      <nav className={sidebar}>
        <div className={logo}>
          🎨 UDS Sample
        </div>
        
        <ul className={navList}>
          {navItems.map(item => (
            <li 
              key={item.id}
              className={navItem}
              data-active={activeNav === item.id}
              onClick={() => setActiveNav(item.id)}
            >
              {item.label}
            </li>
          ))}
        </ul>

        <div style={{ 
          marginTop: 'auto', 
          padding: themeVars.spacing.base,
          backgroundColor: themeVars.color.surfaceVariant,
          borderRadius: themeVars.borderRadius.medium,
          fontSize: themeVars.typography.caption.fontSize
        }}>
          <div>🎯 현재 테마</div>
          <div style={{ 
            color: themeVars.color.primary.500,
            fontWeight: '600',
            marginTop: themeVars.spacing.xs
          }}>
            {currentTheme}
          </div>
          <div style={{ marginTop: themeVars.spacing.xs }}>
            {isDark ? '🌙 다크 모드' : '☀️ 라이트 모드'}
          </div>
        </div>
      </nav>

      {/* 🎯 헤더 */}
      <header className={header}>
        <div>
          <h1 style={{ 
            fontSize: themeVars.typography.heading1.fontSize,
            fontWeight: themeVars.typography.heading1.fontWeight,
            color: themeVars.color.onBackground
          }}>
            UDS 토큰 시스템 샘플
          </h1>
          <p style={{ 
            fontSize: themeVars.typography.caption.fontSize,
            color: themeVars.color.onSurfaceVariant,
            marginTop: themeVars.spacing.xs
          }}>
            Vanilla Extract All-in-One 시스템 데모
          </p>
        </div>
        
        <ThemeToggle />
      </header>

      {/* 📊 메인 콘텐츠 */}
      <main className={main}>
        {/* 통계 카드들 */}
        <section>
          <h2 className={sectionTitle}>📊 실시간 통계</h2>
          <div className={statsGrid}>
            {stats.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </div>
        </section>

        {/* 제품 카드들 */}
        <section>
          <h2 className={sectionTitle}>🚀 제품 목록</h2>
          <div className={productsGrid}>
            {products.map(product => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* 테마 데모 섹션 */}
        <section>
          <h2 className={sectionTitle}>🎨 테마 시스템 데모</h2>
          <div style={{
            backgroundColor: themeVars.color.surface,
            padding: themeVars.spacing.large,
            borderRadius: themeVars.borderRadius.large,
            border: `1px solid ${themeVars.color.outline}`
          }}>
            <h3 style={{ 
              color: themeVars.color.primary.500,
              marginBottom: themeVars.spacing.base,
              fontSize: themeVars.typography.heading2.fontSize
            }}>
              🔥 실시간 테마 전환
            </h3>
            <p style={{ 
              color: themeVars.color.onSurface,
              lineHeight: themeVars.typography.body.lineHeight,
              marginBottom: themeVars.spacing.base
            }}>
              위의 테마 토글을 사용해서 테마를 변경해보세요. 
              모든 요소가 즉시 업데이트되는 것을 확인할 수 있습니다!
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: themeVars.spacing.base,
              marginTop: themeVars.spacing.base
            }}>
              {['primary', 'success', 'warning', 'error'].map(color => (
                <div key={color} style={{
                  padding: themeVars.spacing.base,
                  backgroundColor: themeVars.color[color as keyof typeof themeVars.color],
                  color: themeVars.color[`on${color.charAt(0).toUpperCase() + color.slice(1)}` as keyof typeof themeVars.color] || themeVars.color.onPrimary,
                  borderRadius: themeVars.borderRadius.medium,
                  textAlign: 'center',
                  fontWeight: '600'
                }}>
                  {color.toUpperCase()}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};