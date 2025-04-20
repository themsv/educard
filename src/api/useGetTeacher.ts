import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { queryKeys } from "const/query-keys";
import { TeacherDetail } from "types/teacher";
import useAuth from "utils/useAuth";

async function getTeacherById(orgId: string, teacherId: string) {
  const response = await axios.get<TeacherDetail>(
    `/EduSphere/organizations/${orgId}/teachers/${teacherId}/`,
  );
  return response.data;
}

function useGetTeacher(teacherId: string) {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  return useQuery({
    queryKey: queryKeys.teacher.detail(orgId, teacherId),
    queryFn: () => getTeacherById(orgId, teacherId),
    enabled: !!orgId && !!teacherId,
  });
}
export default useGetTeacher;
