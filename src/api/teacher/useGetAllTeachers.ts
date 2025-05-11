import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { queryKeys } from "const/query-keys";
import { TeacherDetail } from "types/teacher";
import useAuth from "utils/useAuth";

async function getAllTeachers(orgId: string) {
  const response = await axios.get<TeacherDetail[]>(
    `/EduSphere/organizations/${orgId}/teachers/`,
  );
  return response.data;
}

function useGetAllTeachers() {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  return useQuery({
    queryKey: queryKeys.teacher.list(orgId),
    queryFn: () => getAllTeachers(orgId),
    enabled: !!orgId,
  });
}
export default useGetAllTeachers;
