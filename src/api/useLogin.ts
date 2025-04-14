import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys } from "const/query-keys";

import ApiUrls from "const/urls";
import { Credentials } from "types/login";

async function login(username: string, password: string) {
  const response = await axios.post(ApiUrls.login, { username, password });
  return response.data;
}

function useLogin() {
  return useMutation({
    mutationKey: mutationKeys.login,
    mutationFn: (credentials: Credentials) =>
      login(credentials.username, credentials.password),
  });
}

export default useLogin;
