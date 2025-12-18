import { Card } from '../common';

const TicketSkeleton = () => {
  return (
    <Card padding="none" className="overflow-hidden">
      {/* Image Skeleton */}
      <div className="h-48 bg-base-300 animate-pulse" />

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <div className="h-5 bg-base-300 rounded animate-pulse w-3/4" />

        {/* Route */}
        <div className="h-4 bg-base-300 rounded animate-pulse w-1/2" />

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-2">
          <div className="h-4 bg-base-300 rounded animate-pulse" />
          <div className="h-4 bg-base-300 rounded animate-pulse" />
        </div>

        {/* Tickets */}
        <div className="h-4 bg-base-300 rounded animate-pulse w-2/3" />

        {/* Perks */}
        <div className="flex gap-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-7 h-7 bg-base-300 rounded-lg animate-pulse" />
          ))}
        </div>

        {/* Button */}
        <div className="h-10 bg-base-300 rounded-lg animate-pulse mt-4" />
      </div>
    </Card>
  );
};

export default TicketSkeleton;