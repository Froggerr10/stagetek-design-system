import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Modal } from './Modal'

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})

it('renders dialog with correct aria role', () => {
  render(<Modal isOpen title="Confirmar" onClose={jest.fn()}>Body</Modal>)
  expect(screen.getByRole('dialog')).toBeInTheDocument()
})

it('calls onClose when Escape is pressed', async () => {
  const onClose = jest.fn()
  render(<Modal isOpen title="Test" onClose={onClose}>Body</Modal>)
  await userEvent.keyboard('{Escape}')
  expect(onClose).toHaveBeenCalled()
})

it('calls onClose when close button is clicked', async () => {
  const onClose = jest.fn()
  render(<Modal isOpen title="Test" onClose={onClose}>Body</Modal>)
  await userEvent.click(screen.getByLabelText('Fechar modal'))
  expect(onClose).toHaveBeenCalled()
})
