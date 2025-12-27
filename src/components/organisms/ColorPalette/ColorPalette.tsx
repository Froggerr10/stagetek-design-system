import React from 'react';
import { ColorSwatch } from '../../molecules/ColorSwatch';
import './ColorPalette.css';

export interface ColorItem {
  name: string;
  value: string;
  description?: string;
}

export interface ColorPaletteProps {
  title?: string;
  colors: ColorItem[];
  columns?: number;
  className?: string;
}

export const ColorPalette: React.FC<ColorPaletteProps> = ({
  title = 'Color Palette',
  colors,
  columns = 5,
  className = ''
}) => (
  <div className={`stagetek-color-palette ${className}`}>
    {title && <h3 className="stagetek-color-palette__title">{title}</h3>}

    <div
      className="stagetek-color-palette__grid"
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {colors.map((color, index) => (
        <ColorSwatch
          key={index}
          color={color.value}
          name={color.name}
          value={color.value}
          className="stagetek-color-palette__swatch"
        />
      ))}
    </div>
  </div>
);