import { HiExclamationCircle } from 'react-icons/hi';
import { cn } from '../../utils/cn';

const ErrorMessage = ({ message, className }) => {
  if (!message) return null;

  return (
    <div
      className={cn(
        'flex items-center gap-2 p-3 bg-error/10 border border-error/20 rounded-lg text-error text-sm',
        className
      )}
    >
      <HiExclamationCircle className="w-5 h-5 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
};

export default ErrorMessage;