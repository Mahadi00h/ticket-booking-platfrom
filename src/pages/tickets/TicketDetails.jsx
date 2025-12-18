import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  HiArrowLeft,
  HiLocationMarker,
  HiCalendar,
  HiClock,
  HiTicket,
  HiUser,
  HiMail,
} from 'react-icons/hi';
import { useAxiosSecure, useAuth } from '../../hooks';
import {
  Container,
  Button,
  Card,
  Badge,
  Spinner,
  BackButton,
} from '../../components/common';
import {
  TransportIcon,
  RouteDisplay,
  PerksDisplay,
  TicketCountdown,
  BookingModal,
} from '../../components/tickets';
import { formatPrice, formatDate, formatTime, formatDeparture } from '../../utils/formatters';
import { isDeparturePassed } from '../../utils/dateUtils';
import { showSuccess, showError } from '../../utils/toastUtils';
import { getPerksByIds } from '../../data/perksData';

const TicketDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { user, dbUser } = useAuth();

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Fetch ticket details
  const { data: ticket, isLoading, isError } = useQuery({
    queryKey: ['ticket', id],
    queryFn: async () => {
      const response = await axiosSecure.get(`/tickets/${id}`);
      return response.data.data;
    },
  });

  // Booking mutation
  const bookingMutation = useMutation({
    mutationFn: async (bookingData) => {
      const response = await axiosSecure.post('/bookings', {
        ticketId: bookingData.ticketId,
        quantity: bookingData.quantity,
      });
      return response.data;
    },
    onSuccess: () => {
      showSuccess('Booking request submitted successfully!');
      setIsBookingModalOpen(false);
      queryClient.invalidateQueries(['ticket', id]);
      navigate('/dashboard/user/bookings');
    },
    onError: (error) => {
      showError(error.response?.data?.message || 'Failed to book ticket');
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="xl" />
      </div>
    );
  }

  if (isError || !ticket) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-base-content mb-2">
            Ticket not found
          </h2>
          <p className="text-base-content/60 mb-4">
            The ticket you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/tickets">
            <Button variant="primary">Browse Tickets</Button>
          </Link>
        </div>
      </div>
    );
  }

  const {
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
    description,
    vendor,
  } = ticket;

  const isExpired = isDeparturePassed(departureDate, departureTime);
  const isAvailable = quantity > 0 && !isExpired;
  const perkItems = getPerksByIds(perks || []);

  const handleBooking = (bookingData) => {
    bookingMutation.mutate(bookingData);
  };

  return (
    <div className="py-8 md:py-12 min-h-screen bg-base-200">
      <Container>
        {/* Back Button */}
        <BackButton to="/tickets" label="Back to Tickets" className="mb-6" />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <Card padding="none" className="overflow-hidden">
              <div className="relative aspect-video">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover"
                />
                {/* Transport Badge */}
                <div className="absolute top-4 left-4">
                  <TransportIcon type={transportType} size="lg" showLabel />
                </div>
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  {isExpired ? (
                    <Badge variant="error" size="lg">Departed</Badge>
                  ) : quantity === 0 ? (
                    <Badge variant="error" size="lg">Sold Out</Badge>
                  ) : quantity <= 5 ? (
                    <Badge variant="warning" size="lg">Only {quantity} left!</Badge>
                  ) : (
                    <Badge variant="success" size="lg">{quantity} Available</Badge>
                  )}
                </div>
              </div>
            </Card>

            {/* Details Card */}
            <Card>
              <h1 className="text-2xl md:text-3xl font-bold text-base-content mb-4">
                {title}
              </h1>

              {/* Route */}
              <div className="flex items-center gap-4 mb-6 p-4 bg-base-200 rounded-lg">
                <div className="flex-1">
                  <p className="text-sm text-base-content/60 mb-1">From</p>
                  <div className="flex items-center gap-2">
                    <HiLocationMarker className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-lg">{fromLocation}</span>
                  </div>
                </div>
                <div className="text-2xl text-base-content/30">→</div>
                <div className="flex-1">
                  <p className="text-sm text-base-content/60 mb-1">To</p>
                  <div className="flex items-center gap-2">
                    <HiLocationMarker className="w-5 h-5 text-secondary" />
                    <span className="font-semibold text-lg">{toLocation}</span>
                  </div>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-3 p-4 bg-base-200 rounded-lg">
                  <HiCalendar className="w-6 h-6 text-primary" />
                  <div>
                    <p className="text-sm text-base-content/60">Departure Date</p>
                    <p className="font-semibold">{formatDate(departureDate, 'EEEE, MMMM dd, yyyy')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-base-200 rounded-lg">
                  <HiClock className="w-6 h-6 text-primary" />
                  <div>
                    <p className="text-sm text-base-content/60">Departure Time</p>
                    <p className="font-semibold">{formatTime(departureTime)}</p>
                  </div>
                </div>
              </div>

              {/* Perks */}
              {perkItems.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-base-content mb-3">
                    Amenities & Perks
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {perkItems.map((perk) => {
                      const Icon = perk.icon;
                      return (
                        <div
                          key={perk.id}
                          className="flex items-center gap-2 px-3 py-2 bg-base-200 rounded-lg"
                        >
                          <Icon className={`w-5 h-5 ${perk.color}`} />
                          <span className="text-sm font-medium">{perk.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Description */}
              {description && (
                <div>
                  <h3 className="text-lg font-semibold text-base-content mb-3">
                    Description
                  </h3>
                  <p className="text-base-content/70 leading-relaxed">
                    {description}
                  </p>
                </div>
              )}
            </Card>

            {/* Vendor Info */}
            <Card>
              <h3 className="text-lg font-semibold text-base-content mb-4">
                Vendor Information
              </h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <HiUser className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-base-content">{vendor.name}</p>
                  <div className="flex items-center gap-1 text-sm text-base-content/60">
                    <HiMail className="w-4 h-4" />
                    {vendor.email}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Countdown */}
              {!isExpired && (
                <Card>
                  <h3 className="text-lg font-semibold text-base-content mb-4 text-center">
                    Departing In
                  </h3>
                  <TicketCountdown
                    departureDate={departureDate}
                    departureTime={departureTime}
                    size="lg"
                    variant="warning"
                    className="justify-center"
                  />
                </Card>
              )}

              {/* Booking Card */}
              <Card>
                <div className="text-center mb-6">
                  <p className="text-sm text-base-content/60 mb-1">Price per ticket</p>
                  <p className="text-3xl font-bold text-primary">
                    {formatPrice(price)}
                  </p>
                </div>

                {/* Availability */}
                <div className="flex items-center justify-center gap-2 mb-6 p-3 bg-base-200 rounded-lg">
                  <HiTicket className="w-5 h-5 text-primary" />
                  <span className="text-sm">
                    {quantity > 0 ? (
                      <span className="text-success font-medium">
                        {quantity} tickets available
                      </span>
                    ) : (
                      <span className="text-error font-medium">Sold Out</span>
                    )}
                  </span>
                </div>

                {/* Book Button */}
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={!isAvailable}
                  onClick={() => setIsBookingModalOpen(true)}
                  leftIcon={<HiTicket className="w-5 h-5" />}
                >
                  {isExpired
                    ? 'Departed'
                    : quantity === 0
                    ? 'Sold Out'
                    : 'Book Now'}
                </Button>

                {/* Disabled Reason */}
                {!isAvailable && (
                  <p className="text-xs text-base-content/50 text-center mt-3">
                    {isExpired
                      ? 'This ticket has already departed.'
                      : 'No tickets available for booking.'}
                  </p>
                )}
              </Card>

              {/* Quick Info */}
              <Card>
                <h3 className="text-sm font-semibold text-base-content mb-3">
                  Quick Info
                </h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center justify-between">
                    <span className="text-base-content/60">Transport</span>
                    <span className="font-medium capitalize">{transportType}</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-base-content/60">Route</span>
                    <span className="font-medium">{fromLocation} → {toLocation}</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-base-content/60">Date</span>
                    <span className="font-medium">{formatDate(departureDate, 'MMM dd, yyyy')}</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-base-content/60">Time</span>
                    <span className="font-medium">{formatTime(departureTime)}</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </div>

        {/* Booking Modal */}
        <BookingModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          ticket={ticket}
          onSubmit={handleBooking}
          isLoading={bookingMutation.isPending}
        />
      </Container>
    </div>
  );
};

export default TicketDetails;