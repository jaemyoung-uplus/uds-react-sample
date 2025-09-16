import { style } from '@vanilla-extract/css';
import { themeVars } from '../tokens/vanilla-extract/index';

export const text = style({
  color: themeVars.text.base.primary,
  marginBottom: '16px',
});

export const button = style({
  backgroundColor: themeVars.container.brand.primary,
  color: themeVars.text.base.white,
  border: 'none',
  padding: '12px 24px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: themeVars.typography.body.base,

  ':hover': {
    backgroundColor: themeVars.container.brand.primaryHigh,
  }
});

export const highlightBox = style({
  backgroundColor: themeVars.container.brand.primaryLow,
  padding: '16px',
  borderRadius: '8px',
  color: themeVars.text.brand.primaryHigh,
});

export const codeBlock = style({
  backgroundColor: themeVars.background.base.high,
  padding: '8px',
  borderRadius: '4px',
  color: themeVars.text.base.secondary,
  fontSize: '14px',
});

export const preBlock = style({
  backgroundColor: themeVars.background.base.high,
  padding: '16px',
  borderRadius: '8px',
  color: themeVars.text.base.secondary,
  fontSize: '12px',
  overflow: 'auto',
});

export const themeLabel = style({
  color: themeVars.text.brand.primary,
});

export const buttonContainer = style({
  display: 'flex',
  gap: themeVars.layout.spacing.gap8,
  marginTop: themeVars.layout.spacing.gap16,
  width: '100%',
  flexWrap: 'wrap',

  '@media': {
    'screen and (max-width: 768px)': {
      gap: '6px',
      flexDirection: 'column',
    }
  }
});

export const flexButton = style({
  flex: '1 1 auto',
  minWidth: 0,
  whiteSpace: 'nowrap',
  textAlign: 'center',
  overflow: 'hidden',
  textOverflow: 'ellipsis',

  '@media': {
    'screen and (max-width: 768px)': {
      width: '100%',
      flex: 'none',
    }
  }
});

export const secondaryThemeButton = style({
  flex: '1 1 auto',
  minWidth: 0,
  backgroundColor: themeVars.container.base.high,
  color: themeVars.text.base.primary,
  border: `1px solid ${themeVars.border.brand.primary}`,
  borderRadius: themeVars.layout.radius.medium,
  padding: '10px 16px',
  cursor: 'pointer',
  fontSize: themeVars.typography.body.base,
  fontWeight: '600',
  transition: 'all 0.3s ease',
  whiteSpace: 'nowrap',
  textAlign: 'center',
  overflow: 'hidden',
  textOverflow: 'ellipsis',

  ':hover': {
    backgroundColor: themeVars.container.brand.primaryLow,
  },

  '@media': {
    'screen and (max-width: 768px)': {
      width: '100%',
      flex: 'none',
      padding: '8px 12px',
      fontSize: '14px',
    }
  }
});

export const codeBlockMargin = style({
  marginTop: '16px',
});