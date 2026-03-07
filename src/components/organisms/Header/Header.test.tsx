import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Header } from './Header';

describe('Header', () => {
  it('renders skip navigation link', () => {
    render(<Header navigationItems={[]} />);
    expect(screen.getByText('Pular para conteúdo')).toHaveAttribute('href', '#main-content');
  });

  it('skip nav link is an anchor tag', () => {
    render(<Header navigationItems={[]} />);
    const skipLink = screen.getByText('Pular para conteúdo');
    expect(skipLink.tagName).toBe('A');
  });

  it('does not render theme toggle when showThemeToggle is false', () => {
    render(<Header navigationItems={[]} showThemeToggle={false} />);
    expect(screen.queryByRole('button', { name: /Alternar para modo/ })).not.toBeInTheDocument();
  });

  it('toggle button has aria-label when showThemeToggle is true', () => {
    render(<Header navigationItems={[]} showThemeToggle />);
    expect(screen.getByLabelText(/Alternar para modo/)).toBeInTheDocument();
  });

  it('toggle button initial aria-pressed is false', () => {
    render(<Header navigationItems={[]} showThemeToggle />);
    const toggle = screen.getByLabelText(/Alternar para modo/);
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
  });

  it('toggle button updates aria-pressed on click', async () => {
    render(<Header navigationItems={[]} showThemeToggle />);
    const toggle = screen.getByLabelText(/Alternar para modo/);
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
  });

  it('toggle aria-label changes based on state', async () => {
    render(<Header navigationItems={[]} showThemeToggle />);
    const toggle = screen.getByLabelText('Alternar para modo escuro');
    await userEvent.click(toggle);
    expect(screen.getByLabelText('Alternar para modo claro')).toBeInTheDocument();
  });

  it('emoji in theme toggle is aria-hidden', () => {
    render(<Header navigationItems={[]} showThemeToggle />);
    const button = screen.getByLabelText(/Alternar para modo/);
    const emojiSpan = button.querySelector('span');
    expect(emojiSpan).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders navigation with aria-label when navigationItems provided', () => {
    render(<Header navigationItems={[{ label: 'Home', href: '/' }]} />);
    expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument();
  });
});
