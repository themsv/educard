import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys } from "const/query-keys";
import useAuth from "utils/useAuth";

async function deleteTeacher(orgId: string, teacherId: string) {
  const response = await axios.delete(
    `/EduSphere/organizations/${orgId}/teachers/${teacherId}/`,
  );
  return response.data;
}

function useDeleteTeacher() {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  return useMutation({
    mutationKey: mutationKeys.crud(orgId, "teacher", "delete"),
    mutationFn: (teacherId: string) => deleteTeacher(orgId, teacherId),
  });
}

export default useDeleteTeacher;
