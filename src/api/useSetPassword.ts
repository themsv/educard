import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys } from "const/query-keys";

async function setPassword(payload: {
  username: string;
  otp: string;
  new_password: string;
}) {
  const response = await axios.post("/auth/confirm-reset/", payload);
  return response.data;
}

function useSetPassword() {
  return useMutation({
    mutationKey: mutationKeys.setPassword,
    mutationFn: setPassword,
  });
}

export default useSetPassword;
