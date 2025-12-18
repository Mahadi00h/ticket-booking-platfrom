import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { HiSpeakerphone } from 'react-icons/hi';
import { useAxiosSecure } from '../../../hooks';
import { DashboardHeader, StatsCard } from '../../../components/dashboard/shared';
import { AdvertiseTable } from '../../../components/dashboard/admin';
import { Card, Badge, EmptyState } from '../../../components/common';
import { showSuccess, showError } from '../../../utils/toastUtils';

const MAX_ADVERTISED = 6;

const AdvertiseTickets = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [togglingId, setTogglingId] = useState(null);

  // Fetch approved tickets
  const { data, isLoading } = useQuery({
    queryKey: ['admin-approved-tickets', currentPage],
    queryFn: async () => {
      const response = await axiosSecure.get(
        `/admin/tickets?status=approved&page=${currentPage}&limit=10`
      );
      return response.data;
    },
  });

  // Fetch currently advertised tickets
  const { data: advertisedData } = useQuery({
    queryKey: ['admin-advertised'],
    queryFn: async () => {
      const response = await axiosSecure.get('/admin/advertised');
      return response.data;
    },
  });

  const tickets = data?.data || [];
  const pagination = data?.pagination || { total: 0, pages: 1 };
  const advertisedTickets = advertisedData?.data || [];
  const advertisedCount = advertisedTickets.length;

  // Toggle advertise mutation
  const toggleMutation = useMutation({
    mutationFn: async ({ ticketId, isAdvertised }) => {
      setTogglingId(ticketId);
      const response = await axiosSecure.patch(`/admin/tickets/${ticketId}/advertise`, {
        isAdvertised,
      });
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(['admin-approved-tickets']);
      queryClient.invalidateQueries(['admin-advertised']);
      showSuccess(
        variables.isAdvertised
          ? 'Ticket is now advertised!'
          : 'Ticket removed from advertisements'
      );
      setTogglingId(null);
    },
    onError: (error) => {
      showError(error.response?.data?.message || 'Failed to update advertisement');
      setTogglingId(null);
    },
  });

  const handleToggleAdvertise = (ticketId, isAdvertised) => {
    // Check max limit
    if (isAdvertised && advertisedCount >= MAX_ADVERTISED) {
      showError(`Maximum ${MAX_ADVERTISED} tickets can be advertised at a time`);
      return;
    }
    toggleMutation.mutate({ ticketId, isAdvertised });
  };

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Advertise Tickets"
        subtitle="Manage featured tickets on homepage"
      />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="text-center py-4">
          <p className="text-3xl font-bold text-primary">{advertisedCount}</p>
          <p className="text-sm text-base-content/60">Currently Advertised</p>
        </Card>
        <Card className="text-center py-4">
          <p className="text-3xl font-bold text-warning">{MAX_ADVERTISED - advertisedCount}</p>
          <p className="text-sm text-base-content/60">Slots Available</p>
        </Card>
        <Card className="text-center py-4">
          <p className="text-3xl font-bold text-success">{pagination.total}</p>
          <p className="text-sm text-base-content/60">Approved Tickets</p>
        </Card>
      </div>

      {/* Currently Advertised */}
      {advertisedTickets.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-base-content flex items-center gap-2">
              <HiSpeakerphone className="w-5 h-5 text-warning" />
              Currently Advertised ({advertisedCount}/{MAX_ADVERTISED})
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {advertisedTickets.map((ticket) => (
              <div
                key={ticket._id}
                className="relative rounded-lg overflow-hidden border border-warning/30 bg-warning/5"
              >
                <img
                  src={ticket.image}
                  alt={ticket.title}
                  className="w-full h-20 object-cover"
                />
                <div className="p-2">
                  <p className="text-xs font-medium line-clamp-1">{ticket.title}</p>
                </div>
                <Badge
                  variant="warning"
                  className="absolute top-1 right-1 text-[10px]"
                >
                  ⭐
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* All Approved Tickets */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-base-content">
            Approved Tickets ({pagination.total})
          </h2>
          {advertisedCount >= MAX_ADVERTISED && (
            <Badge variant="warning">Max advertisements reached</Badge>
          )}
        </div>

        <AdvertiseTable
          tickets={tickets}
          isLoading={isLoading}
          onToggleAdvertise={handleToggleAdvertise}
          togglingId={togglingId}
          advertisedCount={advertisedCount}
          maxAdvertised={MAX_ADVERTISED}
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

export default AdvertiseTickets;