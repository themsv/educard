import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "utils/useAuth";
import { queryKeys } from "const/query-keys";
import { ClassInfo } from "types/class";

async function getAllClasses(orgId: string) {
  const response = await axios.get<ClassInfo[]>(
    `/EduSphere/organizations/${orgId}/classes/`,
  );
  return response.data;
}

function useGetAllClasses() {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  return useQuery({
    queryKey: queryKeys.class.list(orgId),
    queryFn: () => getAllClasses(orgId),
    enabled: !!orgId,
  });
}
export default useGetAllClasses;
