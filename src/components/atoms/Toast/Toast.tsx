import React from 'react';
import './Toast.css';

export interface ToastProps {
  children: React.ReactNode;
  variant?: 'success' | 'error' | 'warning' | 'info';
  onClose?: () => void;
  className?: string;
}

export const Toast: React.FC<ToastProps> = ({ children, variant = 'info', onClose, className = '' }) => (
  <div className={`stagetek-toast stagetek-toast--${variant} ${className}`} role="alert">
    <span className="stagetek-toast__content">{children}</span>
    {onClose && <button className="stagetek-toast__close" onClick={onClose} aria-label="Close">×</button>}
  </div>
);