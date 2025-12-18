import { HiArrowRight } from 'react-icons/hi';
import { cn } from '../../utils/cn';

const RouteDisplay = ({ from, to, size = 'md', className }) => {
  const sizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <div className={cn('flex items-center gap-2', sizes[size], className)}>
      <span className="font-medium text-base-content">{from}</span>
      <HiArrowRight className="w-4 h-4 text-base-content/50" />
      <span className="font-medium text-base-content">{to}</span>
    </div>
  );
};

export default RouteDisplay;