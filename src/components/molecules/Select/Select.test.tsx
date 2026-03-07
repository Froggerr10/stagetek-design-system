import { render, screen } from '@testing-library/react'
import { Select } from './Select'

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})

it('renders with placeholder', () => {
  render(<Select options={[]} onValueChange={jest.fn()} placeholder="Escolha" />)
  expect(screen.getByText('Escolha')).toBeInTheDocument()
})

it('shows error alert when error provided', () => {
  render(<Select options={[]} onValueChange={jest.fn()} error="Obrigatório" />)
  expect(screen.getByRole('alert')).toHaveTextContent('Obrigatório')
})
