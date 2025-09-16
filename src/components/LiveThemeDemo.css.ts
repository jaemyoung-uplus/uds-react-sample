import { style } from '@vanilla-extract/css';
import { themeVars } from '../tokens/vanilla-extract/index';

export const liveDemo = style({
  backgroundColor: themeVars.background.base.high,
  border: `2px solid ${themeVars.border.brand.primary}`,
  borderRadius: themeVars.layout.radius.large,
  padding: themeVars.layout.spacing.gap16,
  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',

});

export const demoTitle = style({
  fontSize: themeVars.typography.title.large,
  fontWeight: '700',
  color: themeVars.text.brand.primary,
  marginBottom: themeVars.layout.spacing.gap8,
  transition: 'all 0.3s ease',
});

export const demoText = style({
  color: themeVars.text.base.primary,
  fontSize: themeVars.typography.body.base,
  lineHeight: '1.6',
  marginBottom: themeVars.layout.spacing.gap16,
  transition: 'all 0.3s ease',
});

export const animatedBox = style({
  backgroundColor: themeVars.container.brand.primary,
  color: themeVars.text.base.white,
  padding: themeVars.layout.spacing.gap8,
  borderRadius: themeVars.layout.radius.medium,
  textAlign: 'center',
  fontWeight: '600',
  transition: 'all 0.5s ease',

  ':hover': {
    backgroundColor: themeVars.container.brand.primaryHigh,
    transform: 'scale(1.02)',
  }
});

export const tokenPath = style({
  backgroundColor: themeVars.background.base.low,
  color: themeVars.text.base.secondary,
  padding: '4px 8px',
  borderRadius: themeVars.layout.radius.small,
  fontFamily: 'monospace',
  fontSize: '12px',
  border: `1px solid ${themeVars.border.base.secondary}`,
  display: 'inline-block',
  margin: '2px',
  transition: 'all 0.3s ease',
});

export const tokenSection = style({
  marginTop: '16px',
});

export const tokenLabel = style({
  color: themeVars.text.base.secondary,
  fontSize: themeVars.typography.body.small,
  marginBottom: '8px',
});