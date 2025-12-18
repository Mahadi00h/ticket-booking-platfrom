import { HiCheck, HiX, HiClock } from 'react-icons/hi';
import { cn } from '../../../utils/cn';

const TicketStatusBadge = ({ status, size = 'md' }) => {
  const config = {
    pending: {
      icon: HiClock,
      label: 'Pending',
      bg: 'bg-warning/10',
      text: 'text-warning',
      border: 'border-warning/20',
    },
    approved: {
      icon: HiCheck,
      label: 'Approved',
      bg: 'bg-success/10',
      text: 'text-success',
      border: 'border-success/20',
    },
    rejected: {
      icon: HiX,
      label: 'Rejected',
      bg: 'bg-error/10',
      text: 'text-error',
      border: 'border-error/20',
    },
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-sm',
  };

  const statusConfig = config[status] || config.pending;
  const Icon = statusConfig.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium rounded-full border',
        sizes[size],
        statusConfig.bg,
        statusConfig.text,
        statusConfig.border
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      {statusConfig.label}
    </span>
  );
};

export default TicketStatusBadge;