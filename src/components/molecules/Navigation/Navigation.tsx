import React from 'react';
import './Navigation.css';

export interface NavigationItem {
  label: string;
  href?: string;
  active?: boolean;
  onClick?: () => void;
}

export interface NavigationProps {
  items: NavigationItem[];
  variant?: 'horizontal' | 'vertical';
  className?: string;
  'aria-label'?: string;
}

export const Navigation: React.FC<NavigationProps> = ({
  items,
  variant = 'horizontal',
  className = '',
  'aria-label': ariaLabel,
}) => (
  <nav
    className={`stagetek-navigation stagetek-navigation--${variant} ${className}`}
    {...(ariaLabel !== undefined ? { 'aria-label': ariaLabel } : {})}
  >
    {items.map((item, index) => (
      <a
        key={index}
        href={item.href || '#'}
        className={`stagetek-navigation__item ${item.active ? 'active' : ''}`}
        onClick={(e) => {
          if (item.onClick) {
            e.preventDefault();
            item.onClick();
          }
        }}
      >
        {item.label}
      </a>
    ))}
  </nav>
);