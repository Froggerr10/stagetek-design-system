import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';

const meta: Meta<typeof Select> = {
  title: 'Molecules/Select',
  component: Select,
};
export default meta;
type Story = StoryObj<typeof Select>;

const options = [
  { value: 'op1', label: 'Opção 1' },
  { value: 'op2', label: 'Opção 2' },
  { value: 'op3', label: 'Opção 3' },
];

export const Default: Story = {
  args: { options, placeholder: 'Selecione...', onValueChange: () => {} },
};

export const WithError: Story = {
  args: { options, error: 'Campo obrigatório', onValueChange: () => {} },
};

export const Disabled: Story = {
  args: { options, disabled: true, onValueChange: () => {} },
};
