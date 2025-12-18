import useRole from './useRole';

const useVendor = () => {
  const { role, isLoading } = useRole();

  return {
    isVendor: role === 'vendor',
    isLoading,
  };
};

export default useVendor;
