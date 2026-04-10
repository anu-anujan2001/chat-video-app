import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "../lib/api";
import toast from "react-hot-toast";


function useLogin() {
  const queryClient = useQueryClient();
  const {
    mutate: loginMutation,
    isPending,
    error,
  } = useMutation({
    mutationFn: login,
    onSuccess: () => {
      toast.success("Login successful!");
      queryClient.invalidateQueries(["authUser"]);
    },

    onError: (error) => {
      const errorMessage =
        error?.response?.data?.message ||
        "Login failed. Please check your credentials and try again.";
      toast.error(errorMessage);
    },
  });

  return { loginMutation, isPending, error };
}

export default useLogin;
