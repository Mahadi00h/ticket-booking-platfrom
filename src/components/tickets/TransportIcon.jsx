import { FaBus, FaTrain, FaShip, FaPlane } from 'react-icons/fa';
import { cn } from '../../utils/cn';

const TransportIcon = ({ type, size = 'md', showLabel = false, className }) => {
  const icons = {
    bus: { icon: FaBus, color: 'text-orange-500', bg: 'bg-orange-100', label: 'Bus' },
    train: { icon: FaTrain, color: 'text-blue-500', bg: 'bg-blue-100', label: 'Train' },
    launch: { icon: FaShip, color: 'text-cyan-500', bg: 'bg-cyan-100', label: 'Launch' },
    plane: { icon: FaPlane, color: 'text-purple-500', bg: 'bg-purple-100', label: 'Plane' },
  };

  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const transport = icons[type] || icons.bus;
  const Icon = transport.icon;

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div
        className={cn(
          'rounded-lg flex items-center justify-center',
          sizes[size],
          transport.bg,
          'dark:bg-opacity-20'
        )}
      >
        <Icon className={cn(iconSizes[size], transport.color)} />
      </div>
      {showLabel && (
        <span className="text-sm font-medium text-base-content">
          {transport.label}
        </span>
      )}
    </div>
  );
};

export default TransportIcon;