import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAxiosSecure, useAuth } from '../../../hooks';
import { DashboardHeader, ProfileCard } from '../../../components/dashboard/shared';
import { Card, Badge } from '../../../components/common';
import { showSuccess, showError } from '../../../utils/toastUtils';

const AdminProfile = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { dbUser, refreshUser } = useAuth();

  // Update profile mutation
  const updateMutation = useMutation({
    mutationFn: async (data) => {
      const response = await axiosSecure.patch(
        `/users/profile/${dbUser?.email}`,
        data
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-profile']);
      refreshUser();
      showSuccess('Profile updated successfully!');
    },
    onError: (error) => {
      showError(error.response?.data?.message || 'Failed to update profile');
    },
  });

  const handleUpdate = async (data) => {
    await updateMutation.mutateAsync(data);
  };

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Admin Profile"
        subtitle="Manage your administrator account"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-2">
          <ProfileCard
            user={dbUser}
            onUpdate={handleUpdate}
            isLoading={updateMutation.isPending}
          />
        </div>

        {/* Admin Info */}
        <div className="space-y-6">
          <Card>
            <h3 className="font-semibold text-base-content mb-4">
              Admin Privileges
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-success rounded-full" />
                Manage all users
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-success rounded-full" />
                Approve/reject tickets
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-success rounded-full" />
                Manage advertisements
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-success rounded-full" />
                Mark vendors as fraud
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-success rounded-full" />
                View all transactions
              </li>
            </ul>
          </Card>

          <Card>
            <h3 className="font-semibold text-base-content mb-4">
              Account Status
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-base-content/70">Role</span>
                <Badge variant="primary">Administrator</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-base-content/70">Status</span>
                <Badge variant="success">Active</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;