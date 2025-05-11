import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { queryKeys } from "const/query-keys";
import { ClassInfo } from "types/class";
import useAuth from "utils/useAuth";

async function getClassById(orgId: string, classId: string) {
  const response = await axios.get<ClassInfo>(
    `/EduSphere/organizations/${orgId}/classes/${classId}/`,
  );
  return response.data;
}

function useGetClass(classId: string) {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  return useQuery({
    queryKey: queryKeys.class.detail(orgId, classId),
    queryFn: () => getClassById(orgId, classId),
    enabled: !!orgId && !!classId,
  });
}
export default useGetClass;
