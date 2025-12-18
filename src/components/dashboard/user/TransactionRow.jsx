import { HiCheckCircle, HiClock, HiXCircle } from 'react-icons/hi';
import { CopyButton } from '../../common';
import { formatPrice, formatDateTime } from '../../../utils/formatters';
import { cn } from '../../../utils/cn';

const TransactionRow = ({ transaction }) => {
  const {
    transactionId,
    ticketTitle,
    amount,
    status,
    paymentDate,
  } = transaction;

  const statusConfig = {
    completed: {
      icon: HiCheckCircle,
      color: 'text-success',
      bg: 'bg-success/10',
      label: 'Completed',
    },
    pending: {
      icon: HiClock,
      color: 'text-warning',
      bg: 'bg-warning/10',
      label: 'Pending',
    },
    failed: {
      icon: HiXCircle,
      color: 'text-error',
      bg: 'bg-error/10',
      label: 'Failed',
    },
  };

  const config = statusConfig[status] || statusConfig.pending;
  const Icon = config.icon;

  return (
    <tr className="hover:bg-base-200/50 transition-colors">
      {/* Transaction ID */}
      <td className="py-4 px-4">
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm text-base-content/70">
            {transactionId?.slice(0, 12)}...
          </span>
          <CopyButton text={transactionId} />
        </div>
      </td>

      {/* Ticket */}
      <td className="py-4 px-4">
        <span className="font-medium text-base-content">{ticketTitle}</span>
      </td>

      {/* Amount */}
      <td className="py-4 px-4">
        <span className="font-semibold text-primary">{formatPrice(amount)}</span>
      </td>

      {/* Status */}
      <td className="py-4 px-4">
        <div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full', config.bg)}>
          <Icon className={cn('w-4 h-4', config.color)} />
          <span className={cn('text-sm font-medium', config.color)}>
            {config.label}
          </span>
        </div>
      </td>

      {/* Date */}
      <td className="py-4 px-4">
        <span className="text-sm text-base-content/70">
          {formatDateTime(paymentDate, 'MMM dd, yyyy hh:mm a')}
        </span>
      </td>
    </tr>
  );
};

export default TransactionRow;