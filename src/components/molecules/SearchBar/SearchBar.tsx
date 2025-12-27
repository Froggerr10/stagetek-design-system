import React from 'react';
import { Input } from '../../atoms/Input';
import { Button } from '../../atoms/Button';
import './SearchBar.css';

export interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search...',
  value = '',
  onChange,
  onSearch,
  className = ''
}) => (
  <div className={`stagetek-search-bar ${className}`}>
    <Input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange?.(e.target.value)}
      className="stagetek-search-bar__input"
    />
    <Button
      variant="primary"
      onClick={() => onSearch?.(value)}
      className="stagetek-search-bar__button"
    >
      🔍
    </Button>
  </div>
);