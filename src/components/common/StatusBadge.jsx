import { cn } from '../../utils/cn';
import { formatBookingStatus, formatVerificationStatus } from '../../utils/formatters';

const StatusBadge = ({ status, type = 'booking', className }) => {
  const formatter = type === 'booking' ? formatBookingStatus : formatVerificationStatus;
  const { label, color } = formatter(status);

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
        'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border',
        colors[color],
        className
      )}
    >
      <span
        className={cn(
          'w-1.5 h-1.5 rounded-full mr-1.5',
          color === 'success' && 'bg-success',
          color === 'warning' && 'bg-warning',
          color === 'error' && 'bg-error',
          color === 'info' && 'bg-info',
          color === 'neutral' && 'bg-base-content/50'
        )}
      />
      {label}
    </span>
  );
};

export default StatusBadge;