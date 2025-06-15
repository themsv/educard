import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys } from "const/query-keys";

async function setPassword(payload: {
  email: string;
  phone: string;
  otp: string;
  new_password: string;
}) {
  const response = await axios.post("/EduSphere/validate/", {
    ...payload,
    otp_type: "forgot_password",
  });
  return response.data;
}

function useSetPassword() {
  return useMutation({
    mutationKey: mutationKeys.setPassword,
    mutationFn: setPassword,
  });
}

export default useSetPassword;
