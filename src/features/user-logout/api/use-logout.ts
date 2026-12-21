import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "./logout.api";
import { authKeys } from "../../../entities/user";

export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: authKeys.me });
    },
  });
};
