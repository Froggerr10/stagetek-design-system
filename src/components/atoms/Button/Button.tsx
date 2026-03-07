import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export const Button = ({ children, variant = 'primary', size = 'md', disabled, loading, type = 'button', className = '', ...props }: ButtonProps) => (
  <button
    type={type} className={`btn btn-${variant} btn-${size} ${className}`}
    disabled={disabled || loading} aria-disabled={disabled || loading} aria-busy={loading || undefined}
    {...props}
  >
    {children}
  </button>
);