import React from 'react';
import './LoadingSpinner.css';

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  color = 'var(--stagetek-red-primary)',
  className = ''
}) => {
  return (
    <div
      className={`stagetek-spinner stagetek-spinner--${size} ${className}`}
      style={{ borderTopColor: color }}
      role="status"
      aria-label="Loading"
    />
  );
};