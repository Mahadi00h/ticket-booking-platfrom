import { cn } from '../../../utils/cn';

const TableRow = ({ children, onClick, isClickable = false, className }) => {
  return (
    <tr
      onClick={onClick}
      className={cn(
        'border-b border-base-200 hover:bg-base-200/50 transition-colors',
        isClickable && 'cursor-pointer',
        className
      )}
    >
      {children}
    </tr>
  );
};

const TableCell = ({ children, className, align = 'left' }) => {
  const alignments = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <td className={cn('py-4 px-4', alignments[align], className)}>
      {children}
    </td>
  );
};

TableRow.Cell = TableCell;

export default TableRow;