import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "utils/useAuth";
import { queryKeys } from "const/query-keys";
import { StudentBasicInfo } from "types/student";

async function getAllStudents(orgId: string) {
  const response = await axios.get<StudentBasicInfo[]>(
    `/EduSphere/organizations/${orgId}/student-list/`,
  );
  return response.data;
}

function useGetAllStudents() {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  return useQuery({
    queryKey: queryKeys.student.list(orgId),
    queryFn: () => getAllStudents(orgId),
    enabled: !!orgId,
  });
}
export default useGetAllStudents;
