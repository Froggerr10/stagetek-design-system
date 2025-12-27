import React from 'react';
import './Breadcrumb.css';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  isActive?: boolean;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: string;
  className?: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  separator = '/',
  className = ''
}) => {
  return (
    <nav className={`stagetek-breadcrumb ${className}`} aria-label="Breadcrumb">
      <ol className="stagetek-breadcrumb__list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="stagetek-breadcrumb__item">
              {item.href && !isLast ? (
                <a
                  href={item.href}
                  className="stagetek-breadcrumb__link"
                  aria-current={item.isActive ? 'page' : undefined}
                >
                  {item.label}
                </a>
              ) : (
                <span
                  className={`stagetek-breadcrumb__text ${isLast ? 'current' : ''}`}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span className="stagetek-breadcrumb__separator" aria-hidden="true">
                  {separator}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};