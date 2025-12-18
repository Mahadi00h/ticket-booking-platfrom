import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { HiTicket } from 'react-icons/hi';
import { useAxiosSecure } from '../../../hooks';
import { DashboardHeader } from '../../../components/dashboard/shared';
import { ManageTicketsTable } from '../../../components/dashboard/admin';
import { Card, Select, EmptyState } from '../../../components/common';
import { showSuccess, showError } from '../../../utils/toastUtils';

const ManageTickets = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [approvingId, setApprovingId] = useState(null);
  const [rejectingId, setRejectingId] = useState(null);

  // Fetch tickets
  const { data, isLoading } = useQuery({
    queryKey: ['admin-tickets', statusFilter, currentPage],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
      });
      if (statusFilter !== 'all') {
        params.set('status', statusFilter);
      }
      const response = await axiosSecure.get(`/admin/tickets?${params}`);
      return response.data;
    },
  });

  const tickets = data?.data || [];
  const pagination = data?.pagination || { total: 0, pages: 1 };

  // Approve mutation
  const approveMutation = useMutation({
    mutationFn: async (ticketId) => {
      setApprovingId(ticketId);
      const response = await axiosSecure.patch(`/admin/tickets/${ticketId}/approve`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-tickets']);
      queryClient.invalidateQueries(['admin-stats']);
      showSuccess('Ticket approved successfully!');
      setApprovingId(null);
    },
    onError: (error) => {
      showError(error.response?.data?.message || 'Failed to approve ticket');
      setApprovingId(null);
    },
  });

  // Reject mutation
  const rejectMutation = useMutation({
    mutationFn: async (ticketId) => {
      setRejectingId(ticketId);
      const response = await axiosSecure.patch(`/admin/tickets/${ticketId}/reject`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-tickets']);
      queryClient.invalidateQueries(['admin-stats']);
      showSuccess('Ticket rejected');
      setRejectingId(null);
    },
    onError: (error) => {
      showError(error.response?.data?.message || 'Failed to reject ticket');
      setRejectingId(null);
    },
  });

  const handleApprove = (ticketId) => {
    approveMutation.mutate(ticketId);
  };

  const handleReject = (ticketId) => {
    rejectMutation.mutate(ticketId);
  };

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' },
  ];

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Manage Tickets"
        subtitle="Review and approve vendor tickets"
      />

      <Card>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-lg font-semibold text-base-content">
            All Tickets ({pagination.total})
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
        <ManageTicketsTable
          tickets={tickets}
          isLoading={isLoading}
          onApprove={handleApprove}
          onReject={handleReject}
          approvingId={approvingId}
          rejectingId={rejectingId}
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

export default ManageTickets;