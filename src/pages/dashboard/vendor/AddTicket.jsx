import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useAxiosSecure } from '../../../hooks';
import { DashboardHeader } from '../../../components/dashboard/shared';
import { AddTicketForm } from '../../../components/dashboard/vendor';
import { showSuccess, showError } from '../../../utils/toastUtils';

const AddTicket = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // Add ticket mutation
  const addMutation = useMutation({
    mutationFn: async (data) => {
      const response = await axiosSecure.post('/tickets', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['vendor-tickets']);
      showSuccess('Ticket added successfully! Waiting for admin approval.');
      navigate('/dashboard/vendor/my-tickets');
    },
    onError: (error) => {
      showError(error.response?.data?.message || 'Failed to add ticket');
    },
  });

  const handleSubmit = (data, resetForm) => {
    addMutation.mutate(data);
  };

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Add New Ticket"
        subtitle="Create a new ticket listing. It will be reviewed by admin before going live."
      />

      <AddTicketForm
        onSubmit={handleSubmit}
        isLoading={addMutation.isPending}
      />
    </div>
  );
};

export default AddTicket;