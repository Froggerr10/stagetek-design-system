import React from 'react';
import './ColorSwatch.css';

export interface ColorSwatchProps {
  color: string;
  name: string;
  value: string;
  copyable?: boolean;
  className?: string;
}

export const ColorSwatch: React.FC<ColorSwatchProps> = ({
  color,
  name,
  value,
  copyable = true,
  className = ''
}) => {
  const handleCopy = () => {
    if (copyable) {
      navigator.clipboard.writeText(value);
    }
  };

  return (
    <div
      className={`stagetek-color-swatch ${copyable ? 'copyable' : ''} ${className}`}
      onClick={handleCopy}
    >
      <div
        className="stagetek-color-swatch__color"
        style={{ background: color }}
      />
      <div className="stagetek-color-swatch__info">
        <div className="stagetek-color-swatch__name">{name}</div>
        <div className="stagetek-color-swatch__value">{value}</div>
      </div>
    </div>
  );
};