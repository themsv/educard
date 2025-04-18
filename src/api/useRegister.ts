import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys } from "const/query-keys";
import { RegisterPayload } from "types/register";

async function register(payload: RegisterPayload) {
  const transformed = new FormData();
  for (const key in payload) {
    const value = payload[key as keyof RegisterPayload];
    if (Array.isArray(value)) {
      value.forEach((file) => transformed.append(key, file));
    } else {
      transformed.append(key, String(value));
    }
  }
  const response = await axios.post("/auth/register/", transformed, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
}

function useRegister() {
  return useMutation({
    mutationKey: mutationKeys.register,
    mutationFn: register,
  });
}

export default useRegister;
