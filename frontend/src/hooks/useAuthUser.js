
import { useQuery } from '@tanstack/react-query';
import { getAuthUser } from '../lib/api';

function useAuthUser() {
  const { data: authData, isLoading, error } = useQuery({
    queryKey: ['authUser'],
    queryFn: getAuthUser,
    retry: false, // Don't retry on failure
  });

  const authUser = authData?.user;

  return { authUser, isLoading, error };
} 

export default useAuthUser