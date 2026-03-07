import { useId } from 'react';
import { Input, type InputProps } from '../../atoms/Input';
import { Label } from '../../atoms/Label';
import './FormField.css';

export interface FormFieldProps extends InputProps {
  label: string;
}

export const FormField = ({ label, error, id, required, ...inputProps }: FormFieldProps) => {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <div className="stagetek-form-field">
      <Label htmlFor={fieldId} required={required ?? false}>{label}</Label>
      <Input id={fieldId} required={required ?? false}
        {...(error !== undefined ? { error } : {})} {...inputProps} />
    </div>
  );
};