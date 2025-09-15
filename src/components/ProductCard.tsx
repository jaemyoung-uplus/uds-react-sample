import React from 'react';
import { style, styleVariants } from '@vanilla-extract/css';
import { themeVars } from '../tokens/vanilla-extract';

const cardContainer = style({
  backgroundColor: themeVars.color.surface,
  borderRadius: themeVars.borderRadius.large,
  boxShadow: themeVars.shadow.medium,
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  border: `1px solid ${themeVars.color.outline}`,
  
  ':hover': {
    transform: 'translateY(-4px)',
    boxShadow: themeVars.shadow.large,
    borderColor: themeVars.color.primary.300,
  }
});

const cardImage = style({
  width: '100%',
  height: '120px',
  backgroundColor: themeVars.color.surfaceVariant,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '48px',
  position: 'relative',
  
  '::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '1px',
    backgroundColor: themeVars.color.outline,
  }
});

const cardContent = style({
  padding: themeVars.spacing.large,
});

const cardTitle = style({
  fontSize: themeVars.typography.heading2.fontSize,
  fontWeight: themeVars.typography.heading2.fontWeight,
  color: themeVars.color.onSurface,
  marginBottom: themeVars.spacing.small,
  lineHeight: themeVars.typography.heading2.lineHeight,
});

const cardDescription = style({
  fontSize: themeVars.typography.body.fontSize,
  color: themeVars.color.onSurfaceVariant,
  lineHeight: themeVars.typography.body.lineHeight,
  marginBottom: themeVars.spacing.base,
});

const cardFooter = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginTop: themeVars.spacing.base,
});

const price = style({
  fontSize: themeVars.typography.heading2.fontSize,
  fontWeight: '700',
  color: themeVars.color.primary.500,
});

const statusBadgeVariants = styleVariants({
  active: {
    backgroundColor: themeVars.color.success,
    color: themeVars.color.onSuccess,
  },
  'coming-soon': {
    backgroundColor: themeVars.color.warning,
    color: themeVars.color.onWarning,
  },
  inactive: {
    backgroundColor: themeVars.color.error,
    color: themeVars.color.onError,
  }
});

const statusBadge = style({
  padding: `${themeVars.spacing.xs} ${themeVars.spacing.small}`,
  borderRadius: themeVars.borderRadius.small,
  fontSize: themeVars.typography.caption.fontSize,
  fontWeight: '600',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
});

const actionButton = style({
  backgroundColor: themeVars.color.primary.500,
  color: themeVars.color.onPrimary,
  border: 'none',
  borderRadius: themeVars.borderRadius.medium,
  padding: `${themeVars.spacing.small} ${themeVars.spacing.base}`,
  fontSize: themeVars.typography.body.fontSize,
  fontWeight: '500',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  marginTop: themeVars.spacing.base,
  width: '100%',
  
  ':hover': {
    backgroundColor: themeVars.color.primary.600,
  },
  
  ':active': {
    backgroundColor: themeVars.color.primary.700,
  },
  
  ':disabled': {
    backgroundColor: themeVars.color.outline,
    color: themeVars.color.onSurfaceVariant,
    cursor: 'not-allowed',
  }
});

interface ProductCardProps {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
  status: 'active' | 'coming-soon' | 'inactive';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  id,
  title,
  description,
  price,
  image,
  status
}) => {
  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '사용 가능';
      case 'coming-soon': return '준비 중';
      case 'inactive': return '비활성';
      default: return '알 수 없음';
    }
  };

  const getActionText = (status: string) => {
    switch (status) {
      case 'active': return '사용하기';
      case 'coming-soon': return '알림 받기';
      case 'inactive': return '문의하기';
      default: return '더 보기';
    }
  };

  const handleAction = () => {
    switch (status) {
      case 'active':
        alert(`${title} 사용을 시작합니다!`);
        break;
      case 'coming-soon':
        alert(`${title} 출시 알림을 등록했습니다.`);
        break;
      case 'inactive':
        alert(`${title}에 대해 문의해주세요.`);
        break;
    }
  };

  return (
    <div className={cardContainer}>
      <div className={cardImage}>
        {image}
      </div>
      
      <div className={cardContent}>
        <h3 className={cardTitle}>
          {title}
        </h3>
        
        <p className={cardDescription}>
          {description}
        </p>
        
        <div className={cardFooter}>
          <span className={price}>
            {price}
          </span>
          
          <span className={`${statusBadge} ${statusBadgeVariants[status]}`}>
            {getStatusText(status)}
          </span>
        </div>
        
        <button 
          className={actionButton}
          onClick={handleAction}
          disabled={status === 'inactive'}
        >
          {getActionText(status)}
        </button>
      </div>
    </div>
  );
};