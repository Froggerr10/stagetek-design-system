import { render, screen } from '@testing-library/react'
import { Checkbox } from './Checkbox'

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})

it('renders with label', () => {
  render(<Checkbox label="Aceito os termos" />)
  expect(screen.getByText('Aceito os termos')).toBeInTheDocument()
})

it('renders checkbox with correct role', () => {
  render(<Checkbox label="Aceito" />)
  expect(screen.getByRole('checkbox')).toBeInTheDocument()
})

it('associates label with checkbox via id', () => {
  render(<Checkbox id="terms" label="Aceito" />)
  const checkbox = screen.getByRole('checkbox')
  const label = screen.getByText('Aceito')
  expect(label).toHaveAttribute('for', checkbox.id)
})
