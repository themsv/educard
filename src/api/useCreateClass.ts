import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys, queryKeys } from "const/query-keys";
import { ClassPayload } from "types/class";
import useAuth from "utils/useAuth";

async function createClass(orgId: string, values: ClassPayload) {
  const response = await axios.post(
    `/EduSphere/organizations/${orgId}/classes/`,
    [values],
  );
  return response.data;
}

function useCreateClass() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const orgId = user?.organization ?? "";
  return useMutation({
    mutationKey: mutationKeys.crud(orgId, "class", "create"),
    mutationFn: (payload: ClassPayload) => createClass(orgId, payload),
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: queryKeys.class.root(orgId) });
    },
  });
}

export default useCreateClass;
