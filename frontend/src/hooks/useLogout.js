
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { LogOut } from '../lib/api';
import toast from 'react-hot-toast';

function useLogout() {
    const queryClient = useQueryClient();
   const { mutate: logoutMutation } = useMutation({
     mutationFn: LogOut,
     onSuccess: () => {
       toast.success("Logged out successfully!");
       queryClient.invalidateQueries(["authUser"]);
     },
   });
    return logoutMutation;
}

export default useLogout