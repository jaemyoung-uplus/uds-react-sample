import { style } from '@vanilla-extract/css';
import { themeVars } from '../tokens/vanilla-extract/index';

export const showcaseGrid = style({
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

export const demoButton = style({
  backgroundColor: themeVars.container.brand.primary,
  color: themeVars.text.base.white,
  border: 'none',
  padding: '10px 16px',
  borderRadius: themeVars.layout.radius.medium,
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: '600',
  transition: 'all 0.3s ease',
  whiteSpace: 'nowrap',
  flex: '1 1 auto',
  minWidth: 0,
  textAlign: 'center',

  ':hover': {
    backgroundColor: themeVars.container.brand.primaryHigh,
    transform: 'translateY(-2px)',
  },

  '@media': {
    'screen and (max-width: 768px)': {
      padding: '8px 12px',
      fontSize: '13px',
    }
  }
});

export const secondaryButton = style({
  backgroundColor: themeVars.background.base.high,
  color: themeVars.text.base.primary,
  border: `2px solid ${themeVars.border.brand.primary}`,
  padding: '8px 14px',
  borderRadius: themeVars.layout.radius.medium,
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: '600',
  transition: 'all 0.3s ease',
  whiteSpace: 'nowrap',
  flex: '1 1 auto',
  minWidth: 0,
  textAlign: 'center',

  ':hover': {
    backgroundColor: themeVars.container.brand.primaryLow,
    borderColor: themeVars.border.brand.primaryHigh,
  },

  '@media': {
    'screen and (max-width: 768px)': {
      padding: '6px 10px',
      fontSize: '13px',
    }
  }
});

export const tokenDisplay = style({
  backgroundColor: themeVars.background.base.high,
  border: `1px solid ${themeVars.border.base.secondary}`,
  borderRadius: themeVars.layout.radius.medium,
  padding: themeVars.layout.spacing.gap16,
  fontFamily: 'monospace',
  fontSize: '13px',
  color: themeVars.text.base.secondary,
  lineHeight: '1.5',
  overflow: 'auto',
  transition: 'all 0.3s ease',
  wordBreak: 'break-all',
  whiteSpace: 'pre-wrap',

  '@media': {
    'screen and (max-width: 768px)': {
      fontSize: '12px',
      padding: themeVars.layout.spacing.gap8,
    }
  }
});

export const brandShowcase = style({
  background: `linear-gradient(135deg, ${themeVars.container.brand.primary}, ${themeVars.container.brand.primaryHigh})`,
  color: themeVars.text.base.white,
  padding: themeVars.layout.spacing.gap16,
  borderRadius: themeVars.layout.radius.large,
  textAlign: 'center',
  fontWeight: '700',
  fontSize: themeVars.typography.title.base,
  transition: 'all 0.5s ease',
});

export const iconGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
  gap: themeVars.layout.spacing.gap8,
  marginTop: themeVars.layout.spacing.gap16,

  '@media': {
    'screen and (max-width: 768px)': {
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: themeVars.layout.spacing.gap8,
    }
  }
});

export const iconItem = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: themeVars.layout.spacing.gap8,
  backgroundColor: themeVars.background.base.high,
  borderRadius: themeVars.layout.radius.small,
  border: `1px solid ${themeVars.border.base.secondary}`,
  transition: 'all 0.3s ease',

  ':hover': {
    backgroundColor: themeVars.container.brand.primaryLow,
    borderColor: themeVars.border.brand.primary,
  }
});

export const iconSymbol = style({
  fontSize: '24px',
  marginBottom: '4px',
  color: themeVars.icon.brand.primary,
});

export const iconLabel = style({
  fontSize: themeVars.typography.body.small,
  color: themeVars.text.base.secondary,
  fontWeight: '500',
});

export const displayLarge = style({
  fontSize: themeVars.typography.display.large,
  fontWeight: '700',
  margin: '0 0 8px 0',
  color: themeVars.text.brand.primary,
  transition: 'all 0.3s ease',
});

export const titleLarge = style({
  fontSize: themeVars.typography.title.large,
  fontWeight: '600',
  margin: '0 0 8px 0',
  color: themeVars.text.base.primary,
  transition: 'all 0.3s ease',
});

export const bodyText = style({
  fontSize: themeVars.typography.body.base,
  margin: '0 0 8px 0',
  color: themeVars.text.base.primary,
  transition: 'all 0.3s ease',
});

export const smallText = style({
  fontSize: themeVars.typography.body.small,
  color: themeVars.text.base.secondary,
  transition: 'all 0.3s ease',
});

export const containerDemo = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
});

export const primaryLowContainer = style({
  backgroundColor: themeVars.container.brand.primaryLow,
  color: themeVars.text.brand.primary,
  padding: themeVars.layout.spacing.gap16,
  borderRadius: themeVars.layout.radius.medium,
  border: `1px solid ${themeVars.border.brand.primary}`,
  transition: 'all 0.4s ease',
});

export const primaryContainer = style({
  backgroundColor: themeVars.container.brand.primary,
  color: themeVars.text.base.white,
  padding: themeVars.layout.spacing.gap16,
  borderRadius: themeVars.layout.radius.medium,
  transition: 'all 0.4s ease',
});

export const primaryHighContainer = style({
  backgroundColor: themeVars.container.brand.primaryHigh,
  color: themeVars.text.base.white,
  padding: themeVars.layout.spacing.gap16,
  borderRadius: themeVars.layout.radius.medium,
  transition: 'all 0.4s ease',
});

export const buttonGroup = style({
  display: 'flex',
  gap: themeVars.layout.spacing.gap8,
  marginTop: themeVars.layout.spacing.gap16,
  width: '100%',
  flexWrap: 'wrap',

  '@media': {
    'screen and (max-width: 768px)': {
      gap: '6px',
      marginTop: themeVars.layout.spacing.gap8,
    }
  }
});

export const tokenDisplayMargin = style({
  marginTop: '16px',
});