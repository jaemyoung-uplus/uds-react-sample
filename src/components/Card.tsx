import React from 'react';
import clsx from 'clsx';
import * as styles from './Card.css';

interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ title, children, className }) => {
  return (
    <div className={clsx(styles.card, className)}>
      <h2 className={styles.cardTitle}>{title}</h2>
      <div className={styles.cardContent}>
        {children}
      </div>
    </div>
  );
};