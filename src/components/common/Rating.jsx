import { HiStar } from 'react-icons/hi';
import { cn } from '../../utils/cn';

const Rating = ({ value = 0, max = 5, size = 'md', className }) => {
  const sizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {[...Array(max)].map((_, index) => (
        <HiStar
          key={index}
          className={cn(
            sizes[size],
            index < value ? 'text-warning' : 'text-base-300'
          )}
        />
      ))}
    </div>
  );
};

export default Rating;