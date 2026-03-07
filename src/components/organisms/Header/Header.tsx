import React from 'react';
import { Navigation, NavigationItem } from '../../molecules/Navigation';
import { Button } from '../../atoms/Button';
import './Header.css';

export interface HeaderProps {
  logo?: string;
  logoAlt?: string;
  navigationItems?: NavigationItem[];
  showThemeToggle?: boolean;
  onThemeToggle?: () => void;
  className?: string;
}

export const Header: React.FC<HeaderProps> = ({
  logo,
  logoAlt = 'Logo',
  navigationItems = [],
  showThemeToggle = true,
  onThemeToggle,
  className = ''
}) => (
  <header className={`stagetek-header ${className}`}>
    <div className="stagetek-header__container">
      <div className="stagetek-header__brand">
        {logo && (
          <img
            src={logo}
            alt={logoAlt}
            className="stagetek-header__logo"
          />
        )}
      </div>

      {navigationItems.length > 0 && (
        <Navigation
          items={navigationItems}
          variant="horizontal"
          className="stagetek-header__navigation"
        />
      )}

      <div className="stagetek-header__actions">
        {showThemeToggle && (
          <Button
            variant="ghost"
            {...(onThemeToggle !== undefined && { onClick: onThemeToggle })}
            className="stagetek-header__theme-toggle"
          >
            🌙
          </Button>
        )}
      </div>
    </div>
  </header>
);