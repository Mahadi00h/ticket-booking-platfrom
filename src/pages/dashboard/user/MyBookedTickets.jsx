import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { HiTicket } from 'react-icons/hi';
import { useAxiosSecure } from '../../../hooks';
import { DashboardHeader } from '../../../components/dashboard/shared';
import { BookedTicketCard } from '../../../components/dashboard/user';
import { PaymentModal } from '../../../components/payment';
import { Spinner, EmptyState, ConfirmModal } from '../../../components/common';
import { showSuccess, showError } from '../../../utils/toastUtils';

const MyBookedTickets = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  // Fetch bookings
  const { data: bookings = [], isLoading } = useQuery({
    queryKey: ['user-bookings'],
    queryFn: async () => {
      const response = await axiosSecure.get('/bookings/my-bookings');
      return response.data.data;
    },
  });

  // Cancel booking mutation
  const cancelMutation = useMutation({
    mutationFn: async (bookingId) => {
      const response = await axiosSecure.patch(`/bookings/${bookingId}/cancel`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['user-bookings']);
      showSuccess('Booking cancelled successfully');
      setIsCancelModalOpen(false);
      setSelectedBooking(null);
    },
    onError: (error) => {
      showError(error.response?.data?.message || 'Failed to cancel booking');
    },
  });

  const handlePay = (booking) => {
    setSelectedBooking(booking);
    setIsPaymentModalOpen(true);
  };

  const handleCancelClick = (booking) => {
    setSelectedBooking(booking);
    setIsCancelModalOpen(true);
  };

  const handleConfirmCancel = () => {
    if (selectedBooking) {
      cancelMutation.mutate(selectedBooking._id);
    }
  };

  const handlePaymentSuccess = () => {
    queryClient.invalidateQueries(['user-bookings']);
    setIsPaymentModalOpen(false);
    setSelectedBooking(null);
  };

  // Group bookings by status
  const pendingBookings = bookings.filter((b) => b.status === 'pending');
  const acceptedBookings = bookings.filter((b) => b.status === 'accepted');
  const paidBookings = bookings.filter((b) => b.status === 'paid');
  const rejectedBookings = bookings.filter((b) => b.status === 'rejected');

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="My Booked Tickets"
        subtitle={`You have ${bookings.length} booking(s)`}
      />

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner size="xl" />
        </div>
      ) : bookings.length === 0 ? (
        <EmptyState
          icon={<HiTicket className="w-16 h-16" />}
          title="No bookings yet"
          description="You haven't booked any tickets yet. Start exploring available tickets!"
          action
          actionLabel="Browse Tickets"
          onAction={() => window.location.href = '/tickets'}
        />
      ) : (
        <div className="space-y-8">
          {/* Accepted - Ready to Pay */}
          {acceptedBookings.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-base-content mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-info rounded-full" />
                Ready to Pay ({acceptedBookings.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {acceptedBookings.map((booking) => (
                  <BookedTicketCard
                    key={booking._id}
                    booking={booking}
                    onPay={handlePay}
                    onCancel={handleCancelClick}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Pending */}
          {pendingBookings.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-base-content mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-warning rounded-full" />
                Pending Approval ({pendingBookings.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pendingBookings.map((booking) => (
                  <BookedTicketCard
                    key={booking._id}
                    booking={booking}
                    onPay={handlePay}
                    onCancel={handleCancelClick}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Paid */}
          {paidBookings.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-base-content mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-success rounded-full" />
                Completed ({paidBookings.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paidBookings.map((booking) => (
                  <BookedTicketCard
                    key={booking._id}
                    booking={booking}
                    onPay={handlePay}
                    onCancel={handleCancelClick}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Rejected */}
          {rejectedBookings.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-base-content mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-error rounded-full" />
                Rejected ({rejectedBookings.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rejectedBookings.map((booking) => (
                  <BookedTicketCard
                    key={booking._id}
                    booking={booking}
                    onPay={handlePay}
                    onCancel={handleCancelClick}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Payment Modal */}
      {selectedBooking && (
        <PaymentModal
          isOpen={isPaymentModalOpen}
          onClose={() => {
            setIsPaymentModalOpen(false);
            setSelectedBooking(null);
          }}
          booking={selectedBooking}
          onSuccess={handlePaymentSuccess}
        />
      )}

      {/* Cancel Confirmation Modal */}
      <ConfirmModal
        isOpen={isCancelModalOpen}
        onClose={() => {
          setIsCancelModalOpen(false);
          setSelectedBooking(null);
        }}
        onConfirm={handleConfirmCancel}
        title="Cancel Booking"
        message="Are you sure you want to cancel this booking? This action cannot be undone."
        confirmText="Yes, Cancel"
        cancelText="No, Keep It"
        variant="danger"
        isLoading={cancelMutation.isPending}
      />
    </div>
  );
};

export default MyBookedTickets;