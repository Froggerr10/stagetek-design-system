import { render, screen } from '@testing-library/react'
import { RadioGroup } from './RadioGroup'

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})

const options = [
  { value: 'a', label: 'Opção A' },
  { value: 'b', label: 'Opção B' },
]

it('renders radiogroup role', () => {
  render(<RadioGroup name="test" options={options} onValueChange={jest.fn()} />)
  expect(screen.getByRole('radiogroup')).toBeInTheDocument()
})

it('renders all radio options', () => {
  render(<RadioGroup name="test" options={options} onValueChange={jest.fn()} />)
  expect(screen.getAllByRole('radio')).toHaveLength(2)
})

it('associates labels with radio items', () => {
  render(<RadioGroup name="test" options={options} onValueChange={jest.fn()} />)
  expect(screen.getByLabelText('Opção A')).toBeInTheDocument()
  expect(screen.getByLabelText('Opção B')).toBeInTheDocument()
})
