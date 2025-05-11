import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys, queryKeys } from "const/query-keys";
import { StudentPayload } from "types/student";
import useAuth from "utils/useAuth";

async function updateStudent(
  orgId: string,
  studentId: string,
  values: StudentPayload,
) {
  const response = await axios.put(
    `/EduSphere/organizations/${orgId}/students/${studentId}/`,
    values,
  );
  return response.data;
}

function useUpdateStudent(studentId: string) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const orgId = user?.organization ?? "";
  return useMutation({
    mutationKey: mutationKeys.crud(orgId, "student", "update"),
    mutationFn: (payload: StudentPayload) =>
      updateStudent(orgId, studentId, payload),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: queryKeys.student.root(orgId),
      });
    },
  });
}

export default useUpdateStudent;
