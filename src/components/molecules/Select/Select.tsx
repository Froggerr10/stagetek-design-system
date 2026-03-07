import * as RadixSelect from '@radix-ui/react-select';
import './Select.css';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  value?: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  id?: string;
}

export const Select = ({
  value, onValueChange, options, placeholder = 'Selecione...',
  disabled, error, id
}: SelectProps) => (
  <div>
    <RadixSelect.Root
      onValueChange={onValueChange}
      disabled={!!disabled}
      {...(value !== undefined ? { value } : {})}
    >
      <RadixSelect.Trigger id={id} className="select-trigger"
        aria-invalid={error ? true : undefined}>
        <RadixSelect.Value placeholder={placeholder} />
        <RadixSelect.Icon className="select-icon">▾</RadixSelect.Icon>
      </RadixSelect.Trigger>
      <RadixSelect.Portal>
        <RadixSelect.Content className="select-content">
          <RadixSelect.Viewport>
            {options.map((opt) => (
              <RadixSelect.Item key={opt.value} value={opt.value} className="select-item">
                <RadixSelect.ItemText>{opt.label}</RadixSelect.ItemText>
              </RadixSelect.Item>
            ))}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
    {error && <span role="alert" className="select-error">{error}</span>}
  </div>
);
