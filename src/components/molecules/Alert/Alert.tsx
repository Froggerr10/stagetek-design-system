import React from 'react';
import './Alert.css';

export type AlertVariant = 'error' | 'success' | 'warning' | 'info';

const ICONS: Record<AlertVariant, string> = {
  error: '❌',
  success: '✅',
  warning: '⚠️',
  info: 'ℹ️',
};

export interface AlertProps {
  variant: AlertVariant;
  title?: string;
  children: React.ReactNode;
  onDismiss?: () => void;
}

export const Alert = ({ variant, title, children, onDismiss }: AlertProps) => {
  const role = variant === 'error' || variant === 'warning' ? 'alert' : 'status';
  return (
    <div className={`alert alert--${variant}`} role={role}>
      <span aria-hidden="true" className="alert-icon">{ICONS[variant]}</span>
      <div className="alert-content">
        {title && <strong className="alert-title">{title}</strong>}
        <div className="alert-body">{children}</div>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fechar alerta"
          className="alert-dismiss"
        >
          ×
        </button>
      )}
    </div>
  );
};
