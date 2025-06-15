import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys } from "const/query-keys";

interface ResetPassword {
  email: string;
  phone: string;
}
async function resetPassword(payload: ResetPassword) {
  const response = await axios.post("/EduSphere/request/", {
    email: payload.email,
    phone: "+91" + payload.phone,
    otp_type: "forgot_password",
  });
  return response.data;
}

function useResetPassword() {
  return useMutation({
    mutationKey: mutationKeys.reset,
    mutationFn: resetPassword,
  });
}

export default useResetPassword;
