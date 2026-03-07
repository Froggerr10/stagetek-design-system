import { useId } from 'react';
import * as RadixCheckbox from '@radix-ui/react-checkbox';
import './Checkbox.css';

export interface CheckboxProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean | 'indeterminate') => void;
  label: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
}

export const Checkbox = ({ checked, onCheckedChange, label, disabled, required, id }: CheckboxProps) => {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  return (
    <div className="checkbox-wrapper">
      <RadixCheckbox.Root
        id={checkboxId}
        className="checkbox-root"
        checked={checked ?? false}
        disabled={!!disabled}
        required={!!required}
        {...(onCheckedChange ? { onCheckedChange } : {})}
      >
        <RadixCheckbox.Indicator className="checkbox-indicator">✓</RadixCheckbox.Indicator>
      </RadixCheckbox.Root>
      <label htmlFor={checkboxId} className="checkbox-label">{label}</label>
    </div>
  );
};
