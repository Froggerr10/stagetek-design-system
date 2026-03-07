import { useId, type TextareaHTMLAttributes } from 'react';
import './Textarea.css';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
  label?: string;
}

export const Textarea = ({ error, label, id, rows = 4, required, ...props }: TextareaProps) => {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const errorId = error ? `${textareaId}-error` : undefined;
  return (
    <div className="textarea-wrapper">
      {label && <label htmlFor={textareaId} className="textarea-label">{label}</label>}
      <textarea id={textareaId} rows={rows} required={required} aria-required={required}
        aria-invalid={error ? true : undefined} aria-describedby={errorId}
        className="textarea" {...props} />
      {error && <span id={errorId} role="alert" className="textarea-error">{error}</span>}
    </div>
  );
};
