import React from 'react';
import './Icon.css';

export interface IconProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 'md', color, className = '' }) => (
  <i className={`stagetek-icon stagetek-icon--${size} ${className}`} style={{ color }} aria-hidden="true">
    {name}
  </i>
);