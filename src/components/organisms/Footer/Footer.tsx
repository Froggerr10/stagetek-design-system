import React from 'react';
import { Navigation, NavigationItem } from '../../molecules/Navigation';
import './Footer.css';

export interface FooterProps {
  logo?: string;
  logoAlt?: string;
  navigationItems?: NavigationItem[];
  copyrightText?: string;
  socialLinks?: NavigationItem[];
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({
  logo,
  logoAlt = 'Logo',
  navigationItems = [],
  copyrightText = '© 2024 STAGETEK. All rights reserved.',
  socialLinks = [],
  className = ''
}) => (
  <footer className={`stagetek-footer ${className}`}>
    <div className="stagetek-footer__container">
      <div className="stagetek-footer__main">
        <div className="stagetek-footer__brand">
          {logo && (
            <img
              src={logo}
              alt={logoAlt}
              className="stagetek-footer__logo"
            />
          )}
        </div>

        {navigationItems.length > 0 && (
          <Navigation
            items={navigationItems}
            variant="horizontal"
            className="stagetek-footer__navigation"
          />
        )}

        {socialLinks.length > 0 && (
          <Navigation
            items={socialLinks}
            variant="horizontal"
            className="stagetek-footer__social"
          />
        )}
      </div>

      <div className="stagetek-footer__bottom">
        <p className="stagetek-footer__copyright">{copyrightText}</p>
      </div>
    </div>
  </footer>
);