import { render, screen } from '@testing-library/react'
import { FormField } from './FormField'

it('associates label with input via auto-generated id', () => {
  render(<FormField label="Email" />)
  const input = screen.getByRole('textbox')
  const label = screen.getByText('Email')
  expect(label).toHaveAttribute('for', input.id)
})

it('passes error prop to Input', () => {
  render(<FormField label="Email" error="Campo obrigatório" />)
  expect(screen.getByRole('alert')).toHaveTextContent('Campo obrigatório')
  expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
})
