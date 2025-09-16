import { style } from '@vanilla-extract/css';
import { themeVars } from '../tokens/vanilla-extract/index';

export const container = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '16px',
  backgroundColor: themeVars.background.base.high, //#1a1a1a
  borderRadius: '12px',
  border: `1px solid ${themeVars.text.base.primary}`,
});

export const label = style({
  fontSize: themeVars.typography.body.base,
  fontWeight: '500',
  color: themeVars.text.base.primary,
  minWidth: 'fit-content',
});

export const toggleButton = style({
  backgroundColor: themeVars.container.brand.primary,
  color: themeVars.text.base.white,
  border: 'none',
  borderRadius: themeVars.layout.radius.medium,
  padding: '8px 12px',
  fontSize: '14px',
  cursor: 'pointer',
  minWidth: '100px',
  height: '40px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: '600',
  transition: 'all 0.3s ease',
  whiteSpace: 'nowrap',
  flexShrink: 0,

  ':hover': {
    backgroundColor: themeVars.container.brand.primaryHigh,
  },

  '@media': {
    'screen and (max-width: 768px)': {
      minWidth: '80px',
      fontSize: '12px',
      padding: '6px 8px',
    },
  },
});
