import { cn } from '../../../utils/cn';
import { formatBookingStatus } from '../../../utils/formatters';

const BookingStatusBadge = ({ status, size = 'md', className }) => {
  const statusInfo = formatBookingStatus(status);

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-sm',
  };

  const colors = {
    success: 'bg-success/10 text-success border-success/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    error: 'bg-error/10 text-error border-error/20',
    info: 'bg-info/10 text-info border-info/20',
    neutral: 'bg-base-300 text-base-content border-base-300',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full border',
        sizes[size],
        colors[statusInfo.color],
        className
      )}
    >
      <span
        className={cn(
          'w-1.5 h-1.5 rounded-full mr-1.5',
          statusInfo.color === 'success' && 'bg-success',
          statusInfo.color === 'warning' && 'bg-warning',
          statusInfo.color === 'error' && 'bg-error',
          statusInfo.color === 'info' && 'bg-info',
          statusInfo.color === 'neutral' && 'bg-base-content/50'
        )}
      />
      {statusInfo.label}
    </span>
  );
};

export default BookingStatusBadge;