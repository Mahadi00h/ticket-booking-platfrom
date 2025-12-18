import useRole from './useRole';

const useAdmin = () => {
  const { role, isLoading } = useRole();

  return {
    isAdmin: role === 'admin',
    isLoading,
  };
};

export default useAdmin;
