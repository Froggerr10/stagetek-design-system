import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Alert } from './Alert';

describe('Alert', () => {
  it('renders with role="alert" for error variant', () => {
    render(<Alert variant="error">Erro na operação</Alert>);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('renders with role="alert" for warning variant', () => {
    render(<Alert variant="warning">Atenção!</Alert>);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('renders with role="status" for success variant', () => {
    render(<Alert variant="success">Salvo com sucesso!</Alert>);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders with role="status" for info variant', () => {
    render(<Alert variant="info">Informação</Alert>);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders title when provided', () => {
    render(<Alert variant="info" title="Título do alerta">Conteúdo</Alert>);
    expect(screen.getByText('Título do alerta')).toBeInTheDocument();
  });

  it('does not render dismiss button when onDismiss is not provided', () => {
    render(<Alert variant="info">Informação</Alert>);
    expect(screen.queryByLabelText('Fechar alerta')).not.toBeInTheDocument();
  });

  it('renders dismiss button when onDismiss is provided', () => {
    render(<Alert variant="info" onDismiss={() => {}}>Informação</Alert>);
    expect(screen.getByLabelText('Fechar alerta')).toBeInTheDocument();
  });

  it('calls onDismiss when close button clicked', async () => {
    const onDismiss = jest.fn();
    render(<Alert variant="info" onDismiss={onDismiss}>Informação</Alert>);
    await userEvent.click(screen.getByLabelText('Fechar alerta'));
    expect(onDismiss).toHaveBeenCalled();
  });
});
