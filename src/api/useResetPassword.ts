import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys } from "const/query-keys";

async function resetPassword(payload: { username: string }) {
  const response = await axios.post("/auth/request-reset/", payload);
  return response.data;
}

function useResetPassword() {
  return useMutation({
    mutationKey: mutationKeys.reset,
    mutationFn: resetPassword,
  });
}

export default useResetPassword;
