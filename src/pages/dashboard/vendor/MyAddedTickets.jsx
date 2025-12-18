import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { HiPlus, HiTicket } from 'react-icons/hi';
import { useAxiosSecure } from '../../../hooks';
import { DashboardHeader } from '../../../components/dashboard/shared';
import { VendorTicketCard } from '../../../components/dashboard/vendor';
import { Button, Spinner, EmptyState, ConfirmModal } from '../../../components/common';
import { showSuccess, showError } from '../../../utils/toastUtils';

const MyAddedTickets = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [ticketToDelete, setTicketToDelete] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Fetch vendor tickets
  const { data: tickets = [], isLoading } = useQuery({
    queryKey: ['vendor-tickets'],
    queryFn: async () => {
      const response = await axiosSecure.get('/tickets/vendor/my-tickets');
      return response.data.data;
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (ticketId) => {
      const response = await axiosSecure.delete(`/tickets/${ticketId}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['vendor-tickets']);
      showSuccess('Ticket deleted successfully');
      setIsDeleteModalOpen(false);
      setTicketToDelete(null);
    },
    onError: (error) => {
      showError(error.response?.data?.message || 'Failed to delete ticket');
    },
  });

  const handleEdit = (ticket) => {
    navigate(`/dashboard/vendor/update-ticket/${ticket._id}`);
  };

  const handleDeleteClick = (ticket) => {
    setTicketToDelete(ticket);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (ticketToDelete) {
      deleteMutation.mutate(ticketToDelete._id);
    }
  };

  // Group tickets by status
  const pendingTickets = tickets.filter((t) => t.verificationStatus === 'pending');
  const approvedTickets = tickets.filter((t) => t.verificationStatus === 'approved');
  const rejectedTickets = tickets.filter((t) => t.verificationStatus === 'rejected');

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="My Tickets"
        subtitle={`You have ${tickets.length} ticket(s)`}
        actions={
          <Link to="/dashboard/vendor/add-ticket">
            <Button variant="primary" leftIcon={<HiPlus className="w-5 h-5" />}>
              Add Ticket
            </Button>
          </Link>
        }
      />

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner size="xl" />
        </div>
      ) : tickets.length === 0 ? (
        <EmptyState
          icon={<HiTicket className="w-16 h-16" />}
          title="No tickets yet"
          description="You haven't added any tickets yet. Create your first listing!"
          action
          actionLabel="Add Ticket"
          onAction={() => navigate('/dashboard/vendor/add-ticket')}
        />
      ) : (
        <div className="space-y-8">
          {/* Pending */}
          {pendingTickets.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-base-content mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-warning rounded-full" />
                Pending Approval ({pendingTickets.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pendingTickets.map((ticket) => (
                  <VendorTicketCard
                    key={ticket._id}
                    ticket={ticket}
                    onEdit={handleEdit}
                    onDelete={handleDeleteClick}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Approved */}
          {approvedTickets.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-base-content mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-success rounded-full" />
                Approved ({approvedTickets.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {approvedTickets.map((ticket) => (
                  <VendorTicketCard
                    key={ticket._id}
                    ticket={ticket}
                    onEdit={handleEdit}
                    onDelete={handleDeleteClick}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Rejected */}
          {rejectedTickets.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-base-content mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-error rounded-full" />
                Rejected ({rejectedTickets.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rejectedTickets.map((ticket) => (
                  <VendorTicketCard
                    key={ticket._id}
                    ticket={ticket}
                    onEdit={handleEdit}
                    onDelete={handleDeleteClick}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setTicketToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Ticket"
        message={`Are you sure you want to delete "${ticketToDelete?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
};

export default MyAddedTickets;