import { Card, Spinner } from '../../common';
import { cn } from '../../../utils/cn';

const ChartCard = ({
  title,
  subtitle,
  children,
  action,
  isLoading = false,
  className,
}) => {
  return (
    <Card className={cn('h-full', className)}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-base-content">{title}</h3>
          {subtitle && (
            <p className="text-sm text-base-content/60">{subtitle}</p>
          )}
        </div>
        {action && <div>{action}</div>}
      </div>

      {/* Chart Content */}
      <div className="relative min-h-[250px]">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <Spinner size="lg" />
          </div>
        ) : (
          children
        )}
      </div>
    </Card>
  );
};

export default ChartCard;