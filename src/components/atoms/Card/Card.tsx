import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'metric' | 'elevated';
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  className = '',
  onClick
}) => {
  const baseClasses = 'card';
  const variantClasses = {
    default: 'card-default',
    metric: 'card-metric',
    elevated: 'card-elevated'
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};