import React from 'react';
import { style, styleVariants } from '@vanilla-extract/css';
import { themeVars } from '../tokens/vanilla-extract';

const cardBase = style({
  padding: themeVars.spacing.large,
  borderRadius: themeVars.borderRadius.large,
  boxShadow: themeVars.shadow.medium,
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  
  ':hover': {
    transform: 'translateY(-2px)',
    boxShadow: themeVars.shadow.large,
  }
});

const statusVariants = styleVariants({
  success: [cardBase, {
    backgroundColor: themeVars.color.success,
    color: themeVars.color.onSuccess,
    
    '::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '4px',
      backgroundColor: themeVars.color.onSuccess,
      opacity: 0.3,
    }
  }],
  warning: [cardBase, {
    backgroundColor: themeVars.color.warning,
    color: themeVars.color.onWarning,
    
    '::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '4px',
      backgroundColor: themeVars.color.onWarning,
      opacity: 0.3,
    }
  }],
  error: [cardBase, {
    backgroundColor: themeVars.color.error,
    color: themeVars.color.onError,
    
    '::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '4px',
      backgroundColor: themeVars.color.onError,
      opacity: 0.3,
    }
  }],
  info: [cardBase, {
    backgroundColor: themeVars.color.info,
    color: themeVars.color.onInfo,
    
    '::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '4px',
      backgroundColor: themeVars.color.onInfo,
      opacity: 0.3,
    }
  }],
  default: [cardBase, {
    backgroundColor: themeVars.color.surface,
    color: themeVars.color.onSurface,
    border: `1px solid ${themeVars.color.outline}`,
  }]
});

const statLabel = style({
  fontSize: themeVars.typography.caption.fontSize,
  fontWeight: '500',
  opacity: 0.8,
  marginBottom: themeVars.spacing.xs,
});

const statValue = style({
  fontSize: themeVars.typography.heading1.fontSize,
  fontWeight: themeVars.typography.heading1.fontWeight,
  lineHeight: 1,
  marginBottom: themeVars.spacing.small,
});

const statTrend = style({
  fontSize: themeVars.typography.caption.fontSize,
  fontWeight: '600',
  opacity: 0.9,
  display: 'flex',
  alignItems: 'center',
  gap: themeVars.spacing.xs,
});

interface StatCardProps {
  label: string;
  value: string;
  trend?: string;
  status?: 'success' | 'warning' | 'error' | 'info' | 'default';
}

export const StatCard: React.FC<StatCardProps> = ({ 
  label, 
  value, 
  trend, 
  status = 'default' 
}) => {
  const getTrendIcon = (trendValue?: string) => {
    if (!trendValue) return '';
    if (trendValue.startsWith('+')) return '📈';
    if (trendValue.startsWith('-')) return '📉';
    return '📊';
  };

  const getTrendColor = (trendValue?: string) => {
    if (!trendValue) return 'inherit';
    if (trendValue.startsWith('+')) return 'rgba(255, 255, 255, 0.9)';
    if (trendValue.startsWith('-')) return 'rgba(255, 255, 255, 0.7)';
    return 'inherit';
  };

  return (
    <div className={statusVariants[status]}>
      <div className={statLabel}>
        {label}
      </div>
      
      <div className={statValue}>
        {value}
      </div>
      
      {trend && (
        <div className={statTrend}>
          <span>{getTrendIcon(trend)}</span>
          <span style={{ color: getTrendColor(trend) }}>
            {trend}
          </span>
        </div>
      )}
    </div>
  );
};