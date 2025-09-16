import { style } from '@vanilla-extract/css';
import { themeVars } from '../tokens/vanilla-extract/index';

export const colorGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
  gap: '8px',
});

export const colorItem = style({
  padding: '16px',
  borderRadius: themeVars.layout.radius.medium,
  textAlign: 'center',
  fontWeight: '600',
  fontSize: themeVars.typography.body.small,
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',
  border: `1px solid transparent`,
  transform: 'translateZ(0)', // GPU 가속화

  ':hover': {
    transform: 'translateY(-4px) scale(1.02) translateZ(0)',
    borderColor: themeVars.border.brand.primary,
    filter: 'brightness(1.1)',
  }
});

export const colorName = style({
  fontWeight: '600',
  marginBottom: '4px',
});

export const colorDescription = style({
  fontSize: '11px',
  opacity: 0.8,
  fontFamily: 'monospace',
});

export const themeStatus = style({
  marginBottom: '12px',
  padding: '8px 12px',
  backgroundColor: themeVars.container.brand.primaryLow,
  borderRadius: themeVars.layout.radius.small,
  fontSize: themeVars.typography.body.small,
  fontWeight: '600',
  color: themeVars.text.brand.primary,
  textAlign: 'center',
  transition: 'all 0.4s ease',
});