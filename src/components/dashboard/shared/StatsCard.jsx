import CountUp from 'react-countup';
import { cn } from '../../../utils/cn';

const StatsCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  prefix = '',
  suffix = '',
  color = 'primary',
  className,
}) => {
  const colors = {
    primary: {
      bg: 'bg-primary/10',
      icon: 'text-primary',
      trend: 'text-primary',
    },
    secondary: {
      bg: 'bg-secondary/10',
      icon: 'text-secondary',
      trend: 'text-secondary',
    },
    success: {
      bg: 'bg-success/10',
      icon: 'text-success',
      trend: 'text-success',
    },
    warning: {
      bg: 'bg-warning/10',
      icon: 'text-warning',
      trend: 'text-warning',
    },
    error: {
      bg: 'bg-error/10',
      icon: 'text-error',
      trend: 'text-error',
    },
    info: {
      bg: 'bg-info/10',
      icon: 'text-info',
      trend: 'text-info',
    },
  };

  const colorConfig = colors[color] || colors.primary;

  return (
    <div
      className={cn(
        'bg-base-100 rounded-xl border border-base-300 p-6 hover:shadow-md transition-shadow',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-base-content/60 mb-1">{title}</p>
          <p className="text-2xl md:text-3xl font-bold text-base-content">
            {prefix}
            <CountUp
              end={value}
              duration={2}
              separator=","
              decimals={typeof value === 'number' && value % 1 !== 0 ? 2 : 0}
            />
            {suffix}
          </p>

          {/* Trend */}
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span
                className={cn(
                  'text-sm font-medium',
                  trend === 'up' ? 'text-success' : 'text-error'
                )}
              >
                {trend === 'up' ? '↑' : '↓'} {trendValue}%
              </span>
              <span className="text-xs text-base-content/50">vs last month</span>
            </div>
          )}
        </div>

        {/* Icon */}
        {Icon && (
          <div className={cn('p-3 rounded-xl', colorConfig.bg)}>
            <Icon className={cn('w-6 h-6', colorConfig.icon)} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsCard;