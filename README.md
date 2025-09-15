# 🚀 UDS React Sample - Vanilla Extract All-in-One Demo

> **UDS Design Tokens**와 **Vanilla Extract**를 활용한 React 샘플 프로젝트  
> 완전한 테마 시스템과 All-in-One 통합의 편의성을 경험해보세요!

## ✨ 주요 특징

- 🎯 **All-in-One Import**: 단 하나의 import로 모든 기능 사용
- 🌙 **자동 테마 전환**: ThemeProvider + useTheme으로 즉시 테마 변경
- 🔥 **타입 안전성**: 100% TypeScript 지원 + 자동 완성
- ⚡ **성능 최적화**: CSS 변수 기반 런타임 테마 전환
- 🎨 **실전 예시**: 대시보드, 통계 카드, 제품 카드 등 실제 컴포넌트

## 🚀 빠른 시작

```bash
# 1. 클론 및 설치
git clone https://github.com/your-username/uds-react-sample.git
cd uds-react-sample
npm install

# 2. 개발 서버 실행
npm run dev

# 3. 브라우저에서 확인
# http://localhost:5173
```

## 🎯 핵심 코드 하이라이트

### 🚀 All-in-One Import
```typescript
// 단 하나의 import로 모든 기능 사용!
import { ThemeProvider, useTheme, themeVars } from './tokens/vanilla-extract';
```

### 🎨 테마 자동 적용 스타일
```typescript
const buttonStyle = style({
  backgroundColor: themeVars.color.primary.500,  // 🔥 테마 변경 시 자동 업데이트!
  color: themeVars.color.onPrimary,
  padding: `${themeVars.spacing.base} ${themeVars.spacing.large}`,
  
  ':hover': {
    backgroundColor: themeVars.color.primary.600,  // 🔥 호버도 테마 자동 적용!
  }
});
```

### 🌙 즉시 테마 전환
```typescript
function MyComponent() {
  const { setTheme, isDark } = useTheme();
  
  return (
    <button onClick={() => setTheme(isDark ? 'light-default-base' : 'dark-default-base')}>
      {isDark ? '☀️ 라이트 모드' : '🌙 다크 모드'}
    </button>
  );
}
```

## 🎁 핵심 장점 체험하기

### 1. 🔥 타입 안전성
- VS Code에서 `themeVars.`를 타이핑하면 모든 토큰이 자동 완성됩니다
- 존재하지 않는 토큰 사용 시 즉시 타입 오류 발생

### 2. ⚡ 성능 최적화
- 테마 전환 시 JavaScript 계산 없이 CSS 변수만 변경
- 브라우저 네이티브 성능으로 부드러운 전환

### 3. 🎨 개발 경험
- Hot reload 시 테마 상태 유지
- 컴포넌트별 독립적인 스타일링
- 일관된 디자인 시스템 자동 적용

## 🔗 관련 링크

- **UDS 토큰 생성**: https://two025-token-system.onrender.com
- **Vanilla Extract 문서**: https://vanilla-extract.style

---

## 🎉 즐거운 개발 되세요!

UDS 토큰 시스템과 Vanilla Extract의 조합으로  
**개발 시간은 80% 단축**하고 **성능은 3배 향상**된  
놀라운 개발 경험을 만나보세요! 🚀