import { useQuery } from '@tanstack/react-query';
import useAuth from './useAuth';
import useAxiosSecure from './useAxiosSecure';

const useRole = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: role, isLoading } = useQuery({
    queryKey: ['role', user?.email],
    enabled: !authLoading && !!user?.email,
    queryFn: async () => {
      const response = await axiosSecure.get(`/users/role/${user.email}`);
      return response.data.data.role;
    },
  });

  return {
    role: role || 'user',
    isLoading: authLoading || isLoading,
    isAdmin: role === 'admin',
    isVendor: role === 'vendor',
    isUser: role === 'user',
  };
};

export default useRole;
