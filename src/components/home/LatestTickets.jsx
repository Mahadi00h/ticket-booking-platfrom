import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiClock } from 'react-icons/hi';
import { useAxiosPublic } from '../../hooks';
import { SectionTitle, Button, Spinner, EmptyState } from '../common';
import TicketCard from '../tickets/TicketCard';

const LatestTickets = () => {
  const axiosPublic = useAxiosPublic();

  const { data: tickets = [], isLoading } = useQuery({
    queryKey: ['latest-tickets'],
    queryFn: async () => {
      const response = await axiosPublic.get('/tickets/latest');
      return response.data.data;
    },
  });

  if (isLoading) {
    return (
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center py-12">
            <Spinner size="lg" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <HiClock className="w-6 h-6 text-primary" />
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                New Arrivals
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-base-content font-heading">
              Latest Tickets
            </h2>
            <p className="mt-1 text-base-content/60">
              Recently added tickets ready for booking
            </p>
          </div>
          <Link to="/tickets">
            <Button variant="outline" rightIcon={<HiArrowRight />}>
              View All
            </Button>
          </Link>
        </div>

        {/* Tickets Grid */}
        {tickets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tickets.slice(0, 8).map((ticket) => (
              <TicketCard key={ticket._id} ticket={ticket} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<HiClock className="w-12 h-12" />}
            title="No tickets available"
            description="Check back later for new tickets"
          />
        )}
      </div>
    </section>
  );
};

export default LatestTickets;