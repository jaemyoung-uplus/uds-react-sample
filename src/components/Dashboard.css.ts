import { style } from '@vanilla-extract/css';
import { themeVars } from '../tokens/vanilla-extract/index';

export const container = style({
  minHeight: '100vh',
  backgroundColor: themeVars.background.base.low,
  color: themeVars.text.base.primary,
  padding: themeVars.layout.spacing.gap16,
  maxWidth: '100vw',
  overflow: 'hidden',

  '@media': {
    'screen and (max-width: 768px)': {
      padding: themeVars.layout.spacing.gap8,
    }
  }
});

export const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: themeVars.layout.spacing.gap16,
  paddingBottom: themeVars.layout.spacing.gap8,
  borderBottom: '1px solid #e2e8f0',
  gap: themeVars.layout.spacing.gap16,
  flexWrap: 'wrap',

  '@media': {
    'screen and (max-width: 768px)': {
      flexDirection: 'column',
      alignItems: 'stretch',
      gap: themeVars.layout.spacing.gap8,
    }
  }
});

export const title = style({
  fontSize: themeVars.typography.display.large,
  fontWeight: '700',
  color: themeVars.text.brand.primary,
  margin: 0,
  lineHeight: '1.2',
  wordBreak: 'keep-all',
  minWidth: 0,
  flex: '1 1 auto',

  '@media': {
    'screen and (max-width: 768px)': {
      fontSize: themeVars.typography.title.large,
      textAlign: 'center',
    }
  }
});

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: themeVars.layout.spacing.gap16,
  marginBottom: themeVars.layout.spacing.gap16,

  '@media': {
    'screen and (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      gap: themeVars.layout.spacing.gap8,
    }
  }
});

export const card = style({
  backgroundColor: themeVars.background.base.high,
  padding: themeVars.layout.spacing.gap16,
  borderRadius: themeVars.layout.radius.large,
  border: '1px solid #e2e8f0',
});

export const cardTitle = style({
  fontSize: themeVars.typography.title.large,
  fontWeight: '600',
  color: themeVars.text.base.primary,
  marginBottom: themeVars.layout.spacing.gap16,
});

export const button = style({
  backgroundColor: themeVars.container.brand.primary,
  color: themeVars.text.base.white,
  border: 'none',
  padding: '12px 24px',
  borderRadius: themeVars.layout.radius.medium,
  cursor: 'pointer',
  fontSize: themeVars.typography.body.base,

  ':hover': {
    backgroundColor: themeVars.container.brand.primaryHigh,
  }
});

export const text = style({
  color: themeVars.text.base.primary,
  marginBottom: themeVars.layout.spacing.gap16,
});

export const highlightBox = style({
  backgroundColor: themeVars.container.brand.primaryLow,
  padding: themeVars.layout.spacing.gap16,
  borderRadius: themeVars.layout.radius.medium,
  color: themeVars.text.brand.primaryHigh,
});

export const codeBlock = style({
  backgroundColor: themeVars.background.base.high,
  padding: themeVars.layout.spacing.gap8,
  borderRadius: themeVars.layout.radius.small,
  color: themeVars.text.base.secondary,
  fontSize: '14px',
});

export const preBlock = style({
  backgroundColor: themeVars.background.base.high,
  padding: themeVars.layout.spacing.gap16,
  borderRadius: themeVars.layout.radius.medium,
  color: themeVars.text.base.secondary,
  fontSize: '12px',
  overflow: 'auto',
});

export const colorGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
  gap: themeVars.layout.spacing.gap8,
});

export const colorItem = style({
  padding: themeVars.layout.spacing.gap16,
  borderRadius: themeVars.layout.radius.medium,
  textAlign: 'center',
  fontWeight: '600',
  fontSize: themeVars.typography.body.small,
});

export const headerControls = style({
  display: 'flex',
  gap: themeVars.layout.spacing.gap8,
  alignItems: 'center',
  flexShrink: 0,
  flexWrap: 'wrap',

  '@media': {
    'screen and (max-width: 768px)': {
      width: '100%',
      justifyContent: 'center',
      gap: themeVars.layout.spacing.gap8,
    }
  }
});

export const cardDescription = style({
  color: themeVars.text.base.primary,
  marginBottom: themeVars.layout.spacing.gap16,
});