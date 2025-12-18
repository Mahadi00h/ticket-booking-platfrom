import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { HiUsers, HiSearch } from 'react-icons/hi';
import { useAxiosSecure } from '../../../hooks';
import { DashboardHeader } from '../../../components/dashboard/shared';
import { ManageUsersTable } from '../../../components/dashboard/admin';
import { Card, Select, SearchInput, ConfirmModal } from '../../../components/common';
import { showSuccess, showError } from '../../../utils/toastUtils';
import { useDebounce } from '../../../hooks';

const ManageUsers = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [roleFilter, setRoleFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [updatingRoleId, setUpdatingRoleId] = useState(null);
  const [markingFraudId, setMarkingFraudId] = useState(null);

  // Confirm modal state
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    userId: null,
    action: null,
    data: null,
  });

  const debouncedSearch = useDebounce(searchTerm, 500);

  // Fetch users
  const { data, isLoading } = useQuery({
    queryKey: ['admin-users', roleFilter, debouncedSearch, currentPage],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
      });
      if (roleFilter !== 'all') {
        params.set('role', roleFilter);
      }
      if (debouncedSearch) {
        params.set('search', debouncedSearch);
      }
      const response = await axiosSecure.get(`/users/all?${params}`);
      return response.data;
    },
  });

  const users = data?.data || [];
  const pagination = data?.pagination || { total: 0, pages: 1 };

  // Update role mutation
  const updateRoleMutation = useMutation({
    mutationFn: async ({ userId, role }) => {
      setUpdatingRoleId(userId);
      const response = await axiosSecure.patch(`/users/role/${userId}`, { role });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-users']);
      queryClient.invalidateQueries(['admin-stats']);
      showSuccess('User role updated successfully!');
      setUpdatingRoleId(null);
      setConfirmModal({ isOpen: false, userId: null, action: null, data: null });
    },
    onError: (error) => {
      showError(error.response?.data?.message || 'Failed to update role');
      setUpdatingRoleId(null);
    },
  });

  // Mark fraud mutation
  const markFraudMutation = useMutation({
    mutationFn: async ({ userId, isFraud }) => {
      setMarkingFraudId(userId);
      const response = await axiosSecure.patch(`/users/fraud/${userId}`, { isFraud });
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(['admin-users']);
      queryClient.invalidateQueries(['admin-stats']);
      showSuccess(
        variables.isFraud
          ? 'Vendor marked as fraud. All tickets hidden.'
          : 'Fraud status removed from vendor.'
      );
      setMarkingFraudId(null);
      setConfirmModal({ isOpen: false, userId: null, action: null, data: null });
    },
    onError: (error) => {
      showError(error.response?.data?.message || 'Failed to update fraud status');
      setMarkingFraudId(null);
    },
  });

  const handleRoleChange = (userId, newRole) => {
    setConfirmModal({
      isOpen: true,
      userId,
      action: 'role',
      data: { role: newRole },
    });
  };

  const handleMarkFraud = (userId, isFraud) => {
    setConfirmModal({
      isOpen: true,
      userId,
      action: 'fraud',
      data: { isFraud },
    });
  };

  const handleConfirmAction = () => {
    const { userId, action, data } = confirmModal;

    if (action === 'role') {
      updateRoleMutation.mutate({ userId, role: data.role });
    } else if (action === 'fraud') {
      markFraudMutation.mutate({ userId, isFraud: data.isFraud });
    }
  };

  const roleOptions = [
    { value: 'all', label: 'All Roles' },
    { value: 'user', label: 'Users' },
    { value: 'vendor', label: 'Vendors' },
    { value: 'admin', label: 'Admins' },
  ];

  const getConfirmMessage = () => {
    const { action, data } = confirmModal;
    if (action === 'role') {
      return `Are you sure you want to change this user's role to "${data.role}"?`;
    }
    if (action === 'fraud') {
      return data.isFraud
        ? 'Are you sure you want to mark this vendor as fraud? All their tickets will be hidden and they will not be able to add new tickets.'
        : 'Are you sure you want to remove the fraud status from this vendor?';
    }
    return '';
  };

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Manage Users"
        subtitle="Manage user roles and permissions"
      />

      <Card>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
          <div className="flex-1">
            <SearchInput
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              onClear={() => setSearchTerm('')}
              placeholder="Search by name or email..."
            />
          </div>
          <Select
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setCurrentPage(1);
            }}
            options={roleOptions}
            className="w-40"
          />
        </div>

        {/* Table */}
        <ManageUsersTable
          users={users}
          isLoading={isLoading}
          onRoleChange={handleRoleChange}
          onMarkFraud={handleMarkFraud}
          updatingRoleId={updatingRoleId}
          markingFraudId={markingFraudId}
          pagination={{
            currentPage,
            totalPages: pagination.pages,
            onPageChange: setCurrentPage,
          }}
        />
      </Card>

      {/* Confirm Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ isOpen: false, userId: null, action: null, data: null })}
        onConfirm={handleConfirmAction}
        title={confirmModal.action === 'fraud' ? 'Confirm Fraud Status' : 'Confirm Role Change'}
        message={getConfirmMessage()}
        confirmText="Confirm"
        cancelText="Cancel"
        variant={confirmModal.action === 'fraud' && confirmModal.data?.isFraud ? 'danger' : 'warning'}
        isLoading={updateRoleMutation.isPending || markFraudMutation.isPending}
      />
    </div>
  );
};

export default ManageUsers;