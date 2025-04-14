import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { Credentials } from "types/login";

async function login(username: string, password: string) {
  const response = await axios.post("/auth/login", { username, password });
  return response.data;
}

function useLogin() {
  return useMutation({
    mutationFn: (credentials: Credentials) =>
      login(credentials.username, credentials.password),
  });
}

export default useLogin;
