import React, { useState, type ReactNode } from 'react';
import './DataTable.css';

export interface Column {
  key: string;
  title: string;
  sortable?: boolean;
  width?: string;
}

export interface DataTableProps {
  columns: Column[];
  data: Record<string, ReactNode>[];
  loading?: boolean;
  onSort?: (key: string, direction: 'asc' | 'desc') => void;
  className?: string;
}

export const DataTable: React.FC<DataTableProps> = ({
  columns,
  data,
  loading = false,
  onSort,
  className = ''
}) => {
  const [sortColumn, setSortColumn] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const handleSort = (column: Column) => {
    if (!column.sortable) return;

    const newDirection = sortColumn === column.key && sortDirection === 'asc' ? 'desc' : 'asc';
    setSortColumn(column.key);
    setSortDirection(newDirection);
    onSort?.(column.key, newDirection);
  };

  if (loading) {
    return (
      <div className={`stagetek-datatable ${className}`}>
        <div className="stagetek-datatable__loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className={`stagetek-datatable ${className}`}>
      <table className="stagetek-datatable__table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={`stagetek-datatable__header ${column.sortable ? 'sortable' : ''} ${sortColumn === column.key ? 'sorted' : ''}`}
                style={{ width: column.width }}
                onClick={() => handleSort(column)}
              >
                <span>{column.title}</span>
                {column.sortable && (
                  <span className="stagetek-datatable__sort-icon">
                    {sortColumn === column.key ? (sortDirection === 'asc' ? '▲' : '▼') : '↕'}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="stagetek-datatable__row">
              {columns.map((column) => (
                <td key={column.key} className="stagetek-datatable__cell">
                  {row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && (
        <div className="stagetek-datatable__empty">No data available</div>
      )}
    </div>
  );
};