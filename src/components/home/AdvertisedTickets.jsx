import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { HiArrowRight, HiStar } from 'react-icons/hi';
import { useAxiosPublic } from '../../hooks';
import { SectionTitle, Button, Spinner } from '../common';
import TicketCard from '../tickets/TicketCard';

import 'swiper/css';
import 'swiper/css/navigation';

const AdvertisedTickets = () => {
  const axiosPublic = useAxiosPublic();

  const { data: tickets = [], isLoading } = useQuery({
    queryKey: ['advertised-tickets'],
    queryFn: async () => {
      const response = await axiosPublic.get('/tickets/advertised');
      return response.data.data;
    },
  });

  if (isLoading) {
    return (
      <section className="py-12 md:py-16 bg-base-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center py-12">
            <Spinner size="lg" />
          </div>
        </div>
      </section>
    );
  }

  if (tickets.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-16 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <HiStar className="w-6 h-6 text-warning" />
              <span className="text-sm font-medium text-warning uppercase tracking-wider">
                Featured
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-base-content font-heading">
              Featured Tickets
            </h2>
            <p className="mt-1 text-base-content/60">
              Hand-picked deals just for you
            </p>
          </div>
          <Link to="/tickets">
            <Button variant="outline" rightIcon={<HiArrowRight />}>
              View All Tickets
            </Button>
          </Link>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-4"
        >
          {tickets.map((ticket) => (
            <SwiperSlide key={ticket._id}>
              <TicketCard ticket={ticket} featured />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default AdvertisedTickets;