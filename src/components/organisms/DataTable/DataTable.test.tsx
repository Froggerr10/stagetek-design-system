import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DataTable } from './DataTable';

const columns = [{ key: 'name', title: 'Nome', sortable: true }];
const data = [{ name: 'Alfa' }, { name: 'Beta' }];

describe('DataTable', () => {
  it('sortable column header is focusable', () => {
    render(<DataTable columns={columns} data={data} />);
    expect(screen.getByRole('columnheader', { name: /Nome/ })).toHaveAttribute('tabindex', '0');
  });

  it('non-sortable column header is not focusable', () => {
    const nonSortable = [{ key: 'name', title: 'Nome' }];
    render(<DataTable columns={nonSortable} data={data} />);
    expect(screen.getByRole('columnheader', { name: /Nome/ })).not.toHaveAttribute('tabindex');
  });

  it('aria-sort defaults to none for sortable column', () => {
    render(<DataTable columns={columns} data={data} />);
    expect(screen.getByRole('columnheader', { name: /Nome/ })).toHaveAttribute('aria-sort', 'none');
  });

  it('sorts on Enter keydown and updates aria-sort', async () => {
    render(<DataTable columns={columns} data={data} />);
    const th = screen.getByRole('columnheader', { name: /Nome/ });
    th.focus();
    await userEvent.keyboard('{Enter}');
    expect(th).toHaveAttribute('aria-sort', 'ascending');
  });

  it('sorts on Space keydown and updates aria-sort', async () => {
    render(<DataTable columns={columns} data={data} />);
    const th = screen.getByRole('columnheader', { name: /Nome/ });
    th.focus();
    await userEvent.keyboard(' ');
    expect(th).toHaveAttribute('aria-sort', 'ascending');
  });

  it('second sort click changes aria-sort to descending', async () => {
    render(<DataTable columns={columns} data={data} />);
    const th = screen.getByRole('columnheader', { name: /Nome/ });
    await userEvent.click(th);
    expect(th).toHaveAttribute('aria-sort', 'ascending');
    await userEvent.click(th);
    expect(th).toHaveAttribute('aria-sort', 'descending');
  });

  it('sort icon is aria-hidden', () => {
    render(<DataTable columns={columns} data={data} />);
    const sortIcon = screen.getByRole('columnheader', { name: /Nome/ }).querySelector('.stagetek-datatable__sort-icon');
    expect(sortIcon).toHaveAttribute('aria-hidden', 'true');
  });
});
