import type { Meta, StoryObj } from '@storybook/react';
import { Icon } from '../src/components/atoms/Icon';

const meta: Meta<typeof Icon> = {
  title: 'Atoms/Icon',
  component: Icon,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    color: { control: 'color' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { name: '★' } };
export const Small: Story = { args: { name: '★', size: 'sm' } };
export const Large: Story = { args: { name: '★', size: 'lg' } };