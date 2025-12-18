import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAxiosSecure, useAuth } from '../../../hooks';
import { DashboardHeader, ProfileCard } from '../../../components/dashboard/shared';
import { Card, Badge } from '../../../components/common';
import { showSuccess, showError } from '../../../utils/toastUtils';

const VendorProfile = () => {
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
      queryClient.invalidateQueries(['vendor-profile']);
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
        title="Vendor Profile"
        subtitle="Manage your vendor account information"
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

        {/* Vendor Status */}
        <div className="space-y-6">
          <Card>
            <h3 className="font-semibold text-base-content mb-4">Vendor Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-base-content/70">Account Status</span>
                <Badge variant={dbUser?.status === 'active' ? 'success' : 'warning'}>
                  {dbUser?.status || 'Active'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-base-content/70">Fraud Status</span>
                <Badge variant={dbUser?.isFraud ? 'error' : 'success'}>
                  {dbUser?.isFraud ? 'Flagged' : 'Clean'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-base-content/70">Verification</span>
                <Badge variant={dbUser?.isVerified ? 'success' : 'warning'}>
                  {dbUser?.isVerified ? 'Verified' : 'Pending'}
                </Badge>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-semibold text-base-content mb-4">Need Help?</h3>
            <p className="text-sm text-base-content/70 mb-4">
              If you have any questions about your vendor account, feel free to contact our support team.
            </p>
            <a
              href="mailto:support@ticketbari.com"
              className="text-primary text-sm hover:underline"
            >
              support@ticketbari.com
            </a>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default VendorProfile;