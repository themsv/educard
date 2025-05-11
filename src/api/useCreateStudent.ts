import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys, queryKeys } from "const/query-keys";
import { StudentPayload } from "types/student";
import useAuth from "utils/useAuth";

async function createStudent(orgId: string, values: StudentPayload) {
  const response = await axios.post(
    `/EduSphere/organizations/${orgId}/students/`,
    {
      ...values,
      student_info: [values.student_info],
    },
  );
  return response.data;
}

function useCreateStudent() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const orgId = user?.organization ?? "";
  return useMutation({
    mutationKey: mutationKeys.crud(orgId, "student", "create"),
    mutationFn: (payload: StudentPayload) => createStudent(orgId, payload),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: queryKeys.student.root(orgId),
      });
    },
  });
}

export default useCreateStudent;
