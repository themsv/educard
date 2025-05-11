import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { queryKeys } from "const/query-keys";
import { StudentDetail } from "types/student";

import useAuth from "utils/useAuth";

async function getStudentById(orgId: string, studentId: string) {
  const response = await axios.get<StudentDetail>(
    `/EduSphere/organizations/${orgId}/students/${studentId}/`,
  );
  return response.data;
}

function useGetStudent(studentId: string) {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  return useQuery({
    queryKey: queryKeys.student.detail(orgId, studentId),
    queryFn: () => getStudentById(orgId, studentId),
    enabled: !!orgId && !!studentId,
  });
}
export default useGetStudent;
