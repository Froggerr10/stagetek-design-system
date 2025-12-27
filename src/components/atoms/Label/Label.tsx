import React from 'react';
import './Label.css';

export interface LabelProps {
  children: React.ReactNode;
  htmlFor?: string;
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Label: React.FC<LabelProps> = ({ children, htmlFor, required = false, size = 'md', className = '' }) => (
  <label htmlFor={htmlFor} className={`stagetek-label stagetek-label--${size} ${className}`}>
    {children}
    {required && <span className="stagetek-label__required">*</span>}
  </label>
);