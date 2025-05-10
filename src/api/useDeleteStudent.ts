import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys } from "const/query-keys";
import useAuth from "utils/useAuth";

async function deleteStudent(orgId: string, studentId: string) {
  const response = await axios.delete(
    `/EduSphere/organizations/${orgId}/students/${studentId}/`,
  );
  return response.data;
}

function useDeleteStudent() {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  return useMutation({
    mutationKey: mutationKeys.crud(orgId, "student", "delete"),
    mutationFn: (studentId: string) => deleteStudent(orgId, studentId),
  });
}

export default useDeleteStudent;
