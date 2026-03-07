import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

export const Input = ({ error, id, className = '', ...props }: InputProps) => {
  const errorId = error && id ? `${id}-error` : undefined;
  return (
    <div className="input-wrapper">
      <input id={id} aria-invalid={error ? true : undefined} aria-describedby={errorId}
        className={`input ${error ? 'input-error' : ''} ${className}`} {...props} />
      {error && <span id={errorId} role="alert" className="error-msg">{error}</span>}
    </div>
  );
};