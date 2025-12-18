import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAxiosSecure, useAuth } from '../../../hooks';
import { DashboardHeader, ProfileCard } from '../../../components/dashboard/shared';
import { showSuccess, showError } from '../../../utils/toastUtils';

const UserProfile = () => {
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
      queryClient.invalidateQueries(['user-profile']);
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
        title="My Profile"
        subtitle="View and manage your account information"
      />

      <div className="max-w-2xl">
        <ProfileCard
          user={dbUser}
          onUpdate={handleUpdate}
          isLoading={updateMutation.isPending}
        />
      </div>
    </div>
  );
};

export default UserProfile;