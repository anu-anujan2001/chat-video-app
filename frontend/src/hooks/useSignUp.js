import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { signup } from "../lib/api";

function useSignUp() {
  const queryClient = useQueryClient();
  const {
    mutate: signupMutation,
    isPending,
    error,
  } = useMutation({
    mutationFn: signup,
    onSuccess: () => {
      toast.success("User created successfully!");
      queryClient.invalidateQueries(["authUser"]);
    },

    onError: (error) => {
      const errorMessage =
        error?.response?.data?.message ||
        "Failed to create account. Please try again.";
      toast.error(errorMessage);
    },
  });
    
    return { signupMutation, isPending, error };
}

export default useSignUp;
