import { useState } from 'react';
import { cn } from '../../utils/cn';

const SeatSelector = ({
  totalSeats = 40,
  bookedSeats = [],
  selectedSeats = [],
  onSeatSelect,
  maxSelectable = 10,
  columns = 4,
  className,
}) => {
  const handleSeatClick = (seatNumber) => {
    if (bookedSeats.includes(seatNumber)) return;

    if (selectedSeats.includes(seatNumber)) {
      onSeatSelect(selectedSeats.filter((s) => s !== seatNumber));
    } else if (selectedSeats.length < maxSelectable) {
      onSeatSelect([...selectedSeats, seatNumber]);
    }
  };

  const getSeatStatus = (seatNumber) => {
    if (bookedSeats.includes(seatNumber)) return 'booked';
    if (selectedSeats.includes(seatNumber)) return 'selected';
    return 'available';
  };

  const seatStyles = {
    available: 'bg-base-200 hover:bg-primary/20 cursor-pointer border-base-300',
    selected: 'bg-primary text-primary-content cursor-pointer border-primary',
    booked: 'bg-base-300 cursor-not-allowed border-base-300 opacity-50',
  };

  const rows = Math.ceil(totalSeats / columns);

  return (
    <div className={cn('space-y-4', className)}>
      {/* Legend */}
      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-base-200 border border-base-300" />
          <span className="text-base-content/70">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-primary" />
          <span className="text-base-content/70">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-base-300 opacity-50" />
          <span className="text-base-content/70">Booked</span>
        </div>
      </div>

      {/* Seat Grid */}
      <div className="bg-base-200 p-4 rounded-lg">
        {/* Driver Section */}
        <div className="flex justify-end mb-4 pb-4 border-b border-base-300">
          <div className="w-10 h-10 rounded-lg bg-base-300 flex items-center justify-center text-xs text-base-content/50">
            🚗
          </div>
        </div>

        {/* Seats */}
        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          }}
        >
          {[...Array(totalSeats)].map((_, index) => {
            const seatNumber = index + 1;
            const status = getSeatStatus(seatNumber);
            const isAisle = (index + 1) % columns === columns / 2;

            return (
              <div
                key={seatNumber}
                className={cn(isAisle && 'mr-4')}
              >
                <button
                  type="button"
                  onClick={() => handleSeatClick(seatNumber)}
                  disabled={status === 'booked'}
                  className={cn(
                    'w-10 h-10 rounded-lg border-2 flex items-center justify-center text-sm font-medium transition-all duration-200',
                    seatStyles[status]
                  )}
                >
                  {seatNumber}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Seats Info */}
      {selectedSeats.length > 0 && (
        <div className="bg-primary/10 p-3 rounded-lg">
          <p className="text-sm text-primary">
            <span className="font-medium">Selected Seats:</span>{' '}
            {selectedSeats.sort((a, b) => a - b).join(', ')}
          </p>
        </div>
      )}
    </div>
  );
};

export default SeatSelector;