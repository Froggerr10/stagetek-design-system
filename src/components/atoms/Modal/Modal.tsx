import React, { useEffect } from 'react';
import './Modal.css';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  className = ''
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="stagetek-modal-overlay" onClick={onClose}>
      <div
        className={`stagetek-modal stagetek-modal--${size} ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="stagetek-modal__header">
            <h3 className="stagetek-modal__title">{title}</h3>
            <button className="stagetek-modal__close" onClick={onClose}>×</button>
          </div>
        )}
        <div className="stagetek-modal__content">{children}</div>
      </div>
    </div>
  );
};