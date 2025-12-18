import { useCountdown } from '../../hooks';
import { cn } from '../../utils/cn';

const Countdown = ({
  targetDate,
  targetTime,
  onExpire,
  showLabels = true,
  size = 'md',
  className,
}) => {
  const { days, hours, minutes, seconds, isExpired, formatted } = useCountdown(
    targetDate,
    targetTime
  );

  if (isExpired) {
    return (
      <div className={cn('text-error font-medium', className)}>
        Departed
      </div>
    );
  }

  const sizes = {
    sm: 'text-sm gap-1',
    md: 'text-base gap-2',
    lg: 'text-lg gap-3',
  };

  const boxSizes = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-14 h-14 text-lg',
    lg: 'w-18 h-18 text-xl',
  };

  return (
    <div className={cn('flex items-center', sizes[size], className)}>
      {/* Days */}
      {days > 0 && (
        <CountdownBox
          value={formatted.days}
          label={showLabels ? 'Days' : null}
          size={boxSizes[size]}
        />
      )}

      {/* Hours */}
      <CountdownBox
        value={formatted.hours}
        label={showLabels ? 'Hours' : null}
        size={boxSizes[size]}
      />

      {/* Minutes */}
      <CountdownBox
        value={formatted.minutes}
        label={showLabels ? 'Mins' : null}
        size={boxSizes[size]}
      />

      {/* Seconds */}
      <CountdownBox
        value={formatted.seconds}
        label={showLabels ? 'Secs' : null}
        size={boxSizes[size]}
      />
    </div>
  );
};

const CountdownBox = ({ value, label, size }) => (
  <div className="flex flex-col items-center">
    <div
      className={cn(
        'flex items-center justify-center bg-primary text-primary-content rounded-lg font-bold',
        size
      )}
    >
      {value}
    </div>
    {label && (
      <span className="text-xs text-base-content/60 mt-1">{label}</span>
    )}
  </div>
);

export default Countdown;