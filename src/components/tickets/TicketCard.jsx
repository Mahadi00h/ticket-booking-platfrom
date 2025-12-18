import { Link } from 'react-router-dom';
import { HiClock, HiTicket, HiCalendar } from 'react-icons/hi';
import { Card, Badge, PriceTag, Countdown } from '../common';
import TransportIcon from './TransportIcon';
import RouteDisplay from './RouteDisplay';
import PerksDisplay from './PerksDisplay';
import { formatDate, formatTime } from '../../utils/formatters';
import { cn } from '../../utils/cn';

const TicketCard = ({ ticket, featured = false, className }) => {
  const {
    _id,
    title,
    image,
    fromLocation,
    toLocation,
    transportType,
    price,
    quantity,
    departureDate,
    departureTime,
    perks,
  } = ticket;

  const isAvailable = quantity > 0;

  return (
    <Card
      hover
      padding="none"
      className={cn(
        'overflow-hidden h-full flex flex-col',
        featured && 'ring-2 ring-primary',
        className
      )}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Featured Badge */}
        {featured && (
          <div className="absolute top-3 left-3">
            <Badge variant="warning" size="sm">
              ⭐ Featured
            </Badge>
          </div>
        )}

        {/* Transport Type */}
        <div className="absolute top-3 right-3">
          <TransportIcon type={transportType} size="sm" />
        </div>

        {/* Price */}
        <div className="absolute bottom-3 right-3">
          <div className="bg-white dark:bg-base-100 px-3 py-1.5 rounded-lg shadow-lg">
            <PriceTag price={price} size="md" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 flex flex-col">
        {/* Title */}
        <h3 className="font-semibold text-base-content line-clamp-1 mb-2">
          {title}
        </h3>

        {/* Route */}
        <RouteDisplay from={fromLocation} to={toLocation} size="sm" className="mb-3" />

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-2 text-sm mb-3">
          <div className="flex items-center gap-1.5 text-base-content/70">
            <HiCalendar className="w-4 h-4" />
            <span>{formatDate(departureDate, 'MMM dd')}</span>
          </div>
          <div className="flex items-center gap-1.5 text-base-content/70">
            <HiClock className="w-4 h-4" />
            <span>{formatTime(departureTime)}</span>
          </div>
        </div>

        {/* Tickets Available */}
        <div className="flex items-center gap-1.5 text-sm mb-3">
          <HiTicket className="w-4 h-4 text-primary" />
          <span className={cn(
            isAvailable ? 'text-success' : 'text-error'
          )}>
            {isAvailable ? `${quantity} tickets available` : 'Sold Out'}
          </span>
        </div>

        {/* Perks */}
        {perks?.length > 0 && (
          <div className="mb-4">
            <PerksDisplay perks={perks} max={4} />
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Action Button */}
        <Link
          to={`/tickets/${_id}`}
          className={cn(
            'btn w-full',
            isAvailable ? 'btn-primary' : 'btn-disabled'
          )}
        >
          See Details
        </Link>
      </div>
    </Card>
  );
};

export default TicketCard;