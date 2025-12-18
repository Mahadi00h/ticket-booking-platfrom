import { useState } from 'react';
import { HiChevronUp, HiChevronDown, HiSelector } from 'react-icons/hi';
import { Spinner, EmptyState, Pagination } from '../../common';
import { cn } from '../../../utils/cn';

const DataTable = ({
  columns,
  data,
  isLoading = false,
  emptyTitle = 'No data found',
  emptyDescription = 'There are no records to display.',
  emptyIcon,
  sortable = false,
  pagination,
  onSort,
  className,
}) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleSort = (key) => {
    if (!sortable) return;

    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }

    setSortConfig({ key, direction });
    onSort?.({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <HiSelector className="w-4 h-4 text-base-content/30" />;
    }
    return sortConfig.direction === 'asc' ? (
      <HiChevronUp className="w-4 h-4 text-primary" />
    ) : (
      <HiChevronDown className="w-4 h-4 text-primary" />
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <EmptyState
        icon={emptyIcon}
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  return (
    <div className={cn('overflow-hidden', className)}>
      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="table w-full">
          {/* Header */}
          <thead>
            <tr className="bg-base-200">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cn(
                    'text-left text-sm font-semibold text-base-content',
                    column.sortable && sortable && 'cursor-pointer select-none',
                    column.className
                  )}
                  style={{ width: column.width }}
                  onClick={() => column.sortable && handleSort(column.key)}
                >
                  <div className="flex items-center gap-1">
                    {column.label}
                    {column.sortable && sortable && getSortIcon(column.key)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {data.map((row, rowIndex) => (
              <tr
                key={row._id || row.id || rowIndex}
                className="hover:bg-base-200/50 transition-colors"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn('py-4', column.cellClassName)}
                  >
                    {column.render
                      ? column.render(row[column.key], row, rowIndex)
                      : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && (
        <div className="flex justify-center mt-6">
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={pagination.onPageChange}
          />
        </div>
      )}
    </div>
  );
};

export default DataTable;