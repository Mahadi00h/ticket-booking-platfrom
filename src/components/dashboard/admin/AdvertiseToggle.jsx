import { Tooltip } from '../../common';
import { cn } from '../../../utils/cn';

const AdvertiseToggle = ({
  isAdvertised,
  ticketId,
  onToggle,
  isLoading = false,
  disabled = false,
  disabledReason,
}) => {
  const handleToggle = () => {
    if (!disabled && !isLoading) {
      onToggle(ticketId, !isAdvertised);
    }
  };

  const toggle = (
    <button
      onClick={handleToggle}
      disabled={disabled || isLoading}
      className={cn(
        'relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200',
        isAdvertised ? 'bg-primary' : 'bg-base-300',
        (disabled || isLoading) && 'opacity-50 cursor-not-allowed'
      )}
    >
      <span
        className={cn(
          'inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200',
          isAdvertised ? 'translate-x-6' : 'translate-x-1',
          isLoading && 'animate-pulse'
        )}
      />
    </button>
  );

  if (disabledReason) {
    return (
      <Tooltip content={disabledReason}>
        {toggle}
      </Tooltip>
    );
  }

  return toggle;
};

export default AdvertiseToggle;