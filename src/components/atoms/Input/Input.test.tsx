import { render, screen } from '@testing-library/react'
import { Input } from './Input'

it('has no aria-invalid by default', () => {
  render(<Input id="email" />)
  expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid')
})

it('sets aria-invalid and shows alert when error provided', () => {
  render(<Input id="email" error="Email inválido" />)
  expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  expect(screen.getByRole('alert')).toHaveTextContent('Email inválido')
})
