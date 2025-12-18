import { useCountdown } from '../../../hooks';
import { cn } from '../../../utils/cn';

const BookingCountdown = ({ departureDate, departureTime, className }) => {
  const { days, hours, minutes, seconds, isExpired, formatted } = useCountdown(
    departureDate,
    departureTime
  );

  if (isExpired) {
    return (
      <span className={cn('text-error font-medium', className)}>
        Departed
      </span>
    );
  }

  // Urgent warning if less than 24 hours
  const isUrgent = days === 0 && hours < 24;

  return (
    <div className={cn('flex items-center gap-1 text-sm', className)}>
      <span className={cn(isUrgent && 'text-warning font-medium')}>
        {days > 0 && `${formatted.days}d `}
        {formatted.hours}h {formatted.minutes}m {formatted.seconds}s
      </span>
      {isUrgent && (
        <span className="text-warning text-xs">(Departing soon!)</span>
      )}
    </div>
  );
};

export default BookingCountdown;