import TicketCard from './TicketCard';
import TicketSkeleton from './TicketSkeleton';
import { EmptyState } from '../common';
import { HiTicket } from 'react-icons/hi';

const TicketGrid = ({ tickets = [], isLoading = false, emptyMessage }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, index) => (
          <TicketSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (tickets.length === 0) {
    return (
      <EmptyState
        icon={<HiTicket className="w-16 h-16" />}
        title="No tickets found"
        description={emptyMessage || "We couldn't find any tickets matching your criteria."}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {tickets.map((ticket) => (
        <TicketCard key={ticket._id} ticket={ticket} />
      ))}
    </div>
  );
};

export default TicketGrid;