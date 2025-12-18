import { cn } from '../../utils/cn';
import Button from './Button';

const EmptyState = ({
  icon,
  title = 'No data found',
  description,
  action,
  actionLabel = 'Take Action',
  onAction,
  className,
}) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-12 px-4 text-center',
        className
      )}
    >
      {icon && (
        <div className="mb-4 text-6xl text-base-content/30">{icon}</div>
      )}
      
      <h3 className="text-lg font-semibold text-base-content mb-2">{title}</h3>
      
      {description && (
        <p className="text-base-content/60 max-w-md mb-6">{description}</p>
      )}
      
      {action && (
        <Button onClick={onAction} variant="primary">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;