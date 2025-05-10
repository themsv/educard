import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys, queryKeys } from "const/query-keys";
import { ClassPayload } from "types/class";
import useAuth from "utils/useAuth";

async function updateClass(
  orgId: string,
  classId: string,
  values: ClassPayload,
) {
  const response = await axios.put(
    `/EduSphere/organizations/${orgId}/classes/${classId}/`,
    values,
  );
  return response.data;
}

function useUpdateClass(classId: string) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const orgId = user?.organization ?? "";
  return useMutation({
    mutationKey: mutationKeys.crud(orgId, "class", "update"),
    mutationFn: (payload: ClassPayload) => updateClass(orgId, classId, payload),
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: queryKeys.class.root(orgId) });
    },
  });
}

export default useUpdateClass;
