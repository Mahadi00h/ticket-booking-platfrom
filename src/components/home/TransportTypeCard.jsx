import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

const TransportTypeCard = ({ type, className }) => {
  const Icon = type.icon;

  return (
    <Link
      to={`/tickets?type=${type.id}`}
      className={cn(
        'group flex flex-col items-center p-6 rounded-2xl bg-base-100 border border-base-300 transition-all duration-300',
        'hover:border-primary hover:shadow-lg hover:-translate-y-1',
        className
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          'w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110',
          type.bgColor,
          type.darkBgColor
        )}
      >
        <Icon className={cn('w-8 h-8', type.color)} />
      </div>

      {/* Name */}
      <h3 className="text-lg font-semibold text-base-content mb-1">
        {type.name}
      </h3>

      {/* Description */}
      <p className="text-sm text-base-content/60 text-center">
        {type.description}
      </p>
    </Link>
  );
};

export default TransportTypeCard;