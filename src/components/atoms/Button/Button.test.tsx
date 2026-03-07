import { render, screen } from '@testing-library/react'
import { Button } from './Button'

it('renders with type="button" by default', () => {
  render(<Button>Click</Button>)
  expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
})

it('renders with type="submit" when explicit', () => {
  render(<Button type="submit">Submit</Button>)
  expect(screen.getByRole('button')).toHaveAttribute('type', 'submit')
})

it('sets aria-disabled when disabled', () => {
  render(<Button disabled>Click</Button>)
  expect(screen.getByRole('button')).toHaveAttribute('aria-disabled', 'true')
})
