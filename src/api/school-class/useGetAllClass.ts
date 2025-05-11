import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "utils/useAuth";
import { queryKeys } from "const/query-keys";
import { ClassInfo } from "types/class";

async function getAllClass(orgId: string) {
  const response = await axios.get<ClassInfo[]>(
    `/EduSphere/organizations/${orgId}/classes/`,
  );
  return response.data;
}

function useGetAllClass() {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  return useQuery({
    queryKey: queryKeys.class.list(orgId),
    queryFn: () => getAllClass(orgId),
    enabled: !!orgId,
  });
}
export default useGetAllClass;
