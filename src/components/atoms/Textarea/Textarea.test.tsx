import { render, screen } from '@testing-library/react'
import { Textarea } from './Textarea'

it('renders textarea with placeholder', () => {
  render(<Textarea placeholder="Digite aqui..." />)
  expect(screen.getByPlaceholderText('Digite aqui...')).toBeInTheDocument()
})

it('shows aria-invalid and alert when error provided', () => {
  render(<Textarea id="msg" error="Campo obrigatório" />)
  expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  expect(screen.getByRole('alert')).toHaveTextContent('Campo obrigatório')
})

it('sets aria-required when required', () => {
  render(<Textarea required />)
  expect(screen.getByRole('textbox')).toHaveAttribute('aria-required', 'true')
})
