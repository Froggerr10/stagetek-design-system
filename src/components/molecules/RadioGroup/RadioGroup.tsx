import * as RadixRadio from '@radix-ui/react-radio-group';
import './RadioGroup.css';

export interface RadioOption { value: string; label: string; }

export interface RadioGroupProps {
  value?: string;
  onValueChange: (value: string) => void;
  options: RadioOption[];
  name: string;
  disabled?: boolean;
}

export const RadioGroup = ({ value, onValueChange, options, name, disabled }: RadioGroupProps) => (
  <RadixRadio.Root
    className="radio-group"
    onValueChange={onValueChange}
    disabled={!!disabled}
    {...(value !== undefined ? { value } : {})}
  >
    {options.map((opt) => (
      <div key={opt.value} className="radio-item">
        <RadixRadio.Item value={opt.value} id={`${name}-${opt.value}`} className="radio-root">
          <RadixRadio.Indicator className="radio-indicator" />
        </RadixRadio.Item>
        <label htmlFor={`${name}-${opt.value}`}>{opt.label}</label>
      </div>
    ))}
  </RadixRadio.Root>
);
