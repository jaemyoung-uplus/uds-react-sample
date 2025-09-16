import { style } from '@vanilla-extract/css';
import { themeVars } from '../tokens/vanilla-extract/index';

export const card = style({
  backgroundColor: themeVars.background.base.high,
  padding: themeVars.layout.spacing.gap16,
  borderRadius: themeVars.layout.radius.large,
  border: `1px solid ${themeVars.border.base.secondary}`,
  minWidth: 0,
  overflow: 'hidden',
  wordWrap: 'break-word',

  '@media': {
    'screen and (max-width: 768px)': {
      padding: '12px',
    }
  }
});

export const cardTitle = style({
  fontSize: themeVars.typography.title.large,
  fontWeight: '600',
  color: themeVars.text.base.primary,
  marginBottom: themeVars.layout.spacing.gap16,
  lineHeight: '1.3',
  wordBreak: 'keep-all',

  '@media': {
    'screen and (max-width: 768px)': {
      fontSize: themeVars.typography.title.base,
      marginBottom: themeVars.layout.spacing.gap8,
    }
  }
});

export const cardContent = style({
  color: themeVars.text.base.primary,
  minWidth: 0,
  overflow: 'hidden',
});