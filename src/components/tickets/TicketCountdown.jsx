import { useCountdown } from '../../hooks';
import { cn } from '../../utils/cn';

const TicketCountdown = ({
  departureDate,
  departureTime,
  size = 'md',
  variant = 'default',
  className,
}) => {
  const { days, hours, minutes, seconds, isExpired, formatted } = useCountdown(
    departureDate,
    departureTime
  );

  if (isExpired) {
    return (
      <div className={cn('text-error font-medium text-sm', className)}>
        Departed
      </div>
    );
  }

  const sizes = {
    sm: {
      container: 'gap-1',
      box: 'w-10 h-10 text-xs',
      label: 'text-[10px]',
    },
    md: {
      container: 'gap-2',
      box: 'w-14 h-14 text-sm',
      label: 'text-xs',
    },
    lg: {
      container: 'gap-3',
      box: 'w-18 h-18 text-lg',
      label: 'text-sm',
    },
  };

  const variants = {
    default: {
      box: 'bg-base-200 text-base-content',
    },
    primary: {
      box: 'bg-primary text-primary-content',
    },
    warning: {
      box: days === 0 && hours < 6 ? 'bg-warning text-warning-content' : 'bg-base-200 text-base-content',
    },
  };

  const sizeConfig = sizes[size];
  const variantConfig = variants[variant];

  const timeUnits = [
    { value: formatted.days, label: 'Days', show: days > 0 },
    { value: formatted.hours, label: 'Hrs', show: true },
    { value: formatted.minutes, label: 'Min', show: true },
    { value: formatted.seconds, label: 'Sec', show: true },
  ];

  return (
    <div className={cn('flex items-center', sizeConfig.container, className)}>
      {timeUnits
        .filter((unit) => unit.show)
        .map((unit, index) => (
          <div key={index} className="flex flex-col items-center">
            <div
              className={cn(
                'flex items-center justify-center rounded-lg font-bold',
                sizeConfig.box,
                variantConfig.box
              )}
            >
              {unit.value}
            </div>
            <span className={cn('text-base-content/60 mt-1', sizeConfig.label)}>
              {unit.label}
            </span>
          </div>
        ))}
    </div>
  );
};

export default TicketCountdown;