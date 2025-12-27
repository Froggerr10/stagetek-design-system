import React from 'react';
import { Input } from '../../atoms/Input';
import { Label } from '../../atoms/Label';
import './FormField.css';

export interface FormFieldProps {
  label: string;
  id?: string;
  error?: string;
  required?: boolean;
  className?: string;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  id = '',
  error,
  required = false,
  className = '',
  inputProps = {}
}) => (
  <div className={`stagetek-form-field ${className}`}>
    <Label htmlFor={id} required={required}>
      {label}
    </Label>
    <Input
      id={id}
      {...inputProps}
      className={`${inputProps.className || ''} ${error ? 'error' : ''}`}
    />
    {error && <span className="stagetek-form-field__error">{error}</span>}
  </div>
);