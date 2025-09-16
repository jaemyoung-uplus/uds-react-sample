import { style } from '@vanilla-extract/css';
import { themeVars } from '../tokens/vanilla-extract/index';

export const container = style({
  display: 'flex',
  alignItems: 'center',
  gap: themeVars.layout.spacing.gap16,
  padding: themeVars.layout.spacing.gap16,
  backgroundColor: themeVars.background.base.high,
  borderRadius: themeVars.layout.radius.large,
  border: `1px solid ${themeVars.border.base.secondary}`,
});

export const select = style({
  backgroundColor: themeVars.background.base.high,
  color: themeVars.text.base.primary,
  border: '1px solid #e2e8f0',
  borderRadius: themeVars.layout.radius.medium,
  padding: '8px 12px',
  fontSize: themeVars.typography.body.base,
  cursor: 'pointer',
  minWidth: '160px',
  maxWidth: '200px',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',

  '@media': {
    'screen and (max-width: 768px)': {
      minWidth: '140px',
      fontSize: '14px',
    }
  }
});

export const toggleButton = style({
  backgroundColor: themeVars.container.brand.primary,
  color: themeVars.text.base.white,
  border: 'none',
  borderRadius: themeVars.layout.radius.medium,
  padding: themeVars.layout.spacing.gap8,
  fontSize: '16px',
  cursor: 'pointer',
  minWidth: '48px',
  height: '44px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  whiteSpace: 'nowrap',
  flexShrink: 0,

  ':hover': {
    backgroundColor: themeVars.container.brand.primaryHigh,
  },

  '@media': {
    'screen and (max-width: 768px)': {
      minWidth: '40px',
      fontSize: '14px',
      padding: '6px',
    }
  }
});

export const label = style({
  fontSize: themeVars.typography.body.base,
  fontWeight: '500',
  whiteSpace: 'nowrap',
  flexShrink: 0,

  '@media': {
    'screen and (max-width: 768px)': {
      fontSize: '14px',
    }
  }
});