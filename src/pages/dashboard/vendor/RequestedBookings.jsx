import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { HiClipboardList } from 'react-icons/hi';
import { useAxiosSecure } from '../../../hooks';
import { DashboardHeader } from '../../../components/dashboard/shared';
import { BookingRequestTable } from '../../../components/dashboard/vendor';
import { Card, EmptyState, Select } from '../../../components/common';
import { showSuccess, showError } from '../../../utils/toastUtils';

const RequestedBookings = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [acceptingId, setAcceptingId] = useState(null);
  const [rejectingId, setRejectingId] = useState(null);

  // Fetch booking requests
  const { data, isLoading } = useQuery({
    queryKey: ['vendor-booking-requests', statusFilter, currentPage],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
      });
      if (statusFilter !== 'all') {
        params.set('status', statusFilter);
      }
      const response = await axiosSecure.get(`/bookings/vendor/requests?${params}`);
      return response.data;
    },
  });

  const bookings = data?.data || [];
  const pagination = data?.pagination || { total: 0, pages: 1 };

  // Accept mutation
  const acceptMutation = useMutation({
    mutationFn: async (bookingId) => {
      setAcceptingId(bookingId);
      const response = await axiosSecure.patch(`/bookings/${bookingId}/accept`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['vendor-booking-requests']);
      showSuccess('Booking accepted successfully!');
      setAcceptingId(null);
    },
    onError: (error) => {
      showError(error.response?.data?.message || 'Failed to accept booking');
      setAcceptingId(null);
    },
  });

  // Reject mutation
  const rejectMutation = useMutation({
    mutationFn: async (bookingId) => {
      setRejectingId(bookingId);
      const response = await axiosSecure.patch(`/bookings/${bookingId}/reject`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['vendor-booking-requests']);
      showSuccess('Booking rejected');
      setRejectingId(null);
    },
    onError: (error) => {
      showError(error.response?.data?.message || 'Failed to reject booking');
      setRejectingId(null);
    },
  });

  const handleAccept = (bookingId) => {
    acceptMutation.mutate(bookingId);
  };

  const handleReject = (bookingId) => {
    rejectMutation.mutate(bookingId);
  };

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'accepted', label: 'Accepted' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'paid', label: 'Paid' },
  ];

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Booking Requests"
        subtitle="Manage booking requests from customers"
      />

      <Card>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-lg font-semibold text-base-content">
            All Requests ({pagination.total})
          </h2>
          <Select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            options={statusOptions}
            className="w-40"
          />
        </div>

        {/* Table */}
        <BookingRequestTable
          bookings={bookings}
          isLoading={isLoading}
          onAccept={handleAccept}
          onReject={handleReject}
          isAccepting={acceptingId}
          isRejecting={rejectingId}
          pagination={{
            currentPage,
            totalPages: pagination.pages,
            onPageChange: setCurrentPage,
          }}
        />
      </Card>
    </div>
  );
};

export default RequestedBookings;