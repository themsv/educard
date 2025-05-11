import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys } from "const/query-keys";
import useAuth from "utils/useAuth";

async function deleteClass(orgId: string, teacherId: string) {
  const response = await axios.delete(
    `/EduSphere/organizations/${orgId}/classes/${teacherId}/`,
  );
  return response.data;
}

function useDeleteClass() {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  return useMutation({
    mutationKey: mutationKeys.crud(orgId, "class", "delete"),
    mutationFn: (teacherId: string) => deleteClass(orgId, teacherId),
  });
}

export default useDeleteClass;
