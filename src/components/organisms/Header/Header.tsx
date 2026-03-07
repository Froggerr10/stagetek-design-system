import React, { useState } from 'react';
import { Navigation, NavigationItem } from '../../molecules/Navigation';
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
  className = '',
}) => {
  const [isDark, setIsDark] = useState(false);

  const handleThemeToggle = () => {
    setIsDark((prev) => !prev);
    onThemeToggle?.();
  };

  return (
    <header className={`stagetek-header ${className}`} role="banner">
      <a href="#main-content" className="skip-nav">
        Pular para conteúdo
      </a>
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
            aria-label="Navegação principal"
            className="stagetek-header__navigation"
          />
        )}

        <div className="stagetek-header__actions">
          {showThemeToggle && (
            <button
              type="button"
              onClick={handleThemeToggle}
              aria-label={isDark ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
              aria-pressed={isDark}
              className="stagetek-header__theme-toggle"
            >
              <span aria-hidden="true">{isDark ? '☀️' : '🌙'}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
