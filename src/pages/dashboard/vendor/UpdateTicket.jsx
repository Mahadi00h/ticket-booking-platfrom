import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAxiosSecure } from '../../../hooks';
import { DashboardHeader } from '../../../components/dashboard/shared';
import { EditTicketForm } from '../../../components/dashboard/vendor';
import { Spinner, Card } from '../../../components/common';
import { showSuccess, showError } from '../../../utils/toastUtils';

const UpdateTicket = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // Fetch ticket details
  const { data: ticket, isLoading, isError } = useQuery({
    queryKey: ['ticket', id],
    queryFn: async () => {
      const response = await axiosSecure.get(`/tickets/${id}`);
      return response.data.data;
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async (data) => {
      const response = await axiosSecure.put(`/tickets/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['vendor-tickets']);
      queryClient.invalidateQueries(['ticket', id]);
      showSuccess('Ticket updated successfully!');
      navigate('/dashboard/vendor/my-tickets');
    },
    onError: (error) => {
      showError(error.response?.data?.message || 'Failed to update ticket');
    },
  });

  const handleSubmit = (data) => {
    updateMutation.mutate(data);
  };

  const handleCancel = () => {
    navigate('/dashboard/vendor/my-tickets');
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner size="xl" />
      </div>
    );
  }

  if (isError || !ticket) {
    return (
      <Card className="text-center py-12">
        <h2 className="text-xl font-semibold text-base-content mb-2">
          Ticket not found
        </h2>
        <p className="text-base-content/60 mb-4">
          The ticket you're trying to edit doesn't exist or has been removed.
        </p>
        <button
          onClick={() => navigate('/dashboard/vendor/my-tickets')}
          className="btn btn-primary"
        >
          Back to My Tickets
        </button>
      </Card>
    );
  }

  // Check if ticket can be edited
  if (ticket.verificationStatus === 'rejected') {
    return (
      <Card className="text-center py-12">
        <h2 className="text-xl font-semibold text-error mb-2">
          Cannot Edit Rejected Ticket
        </h2>
        <p className="text-base-content/60 mb-4">
          This ticket was rejected by admin and cannot be edited.
        </p>
        <button
          onClick={() => navigate('/dashboard/vendor/my-tickets')}
          className="btn btn-primary"
        >
          Back to My Tickets
        </button>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Update Ticket"
        subtitle="Edit your ticket details"
      />

      <EditTicketForm
        ticket={ticket}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={updateMutation.isPending}
      />
    </div>
  );
};

export default UpdateTicket;