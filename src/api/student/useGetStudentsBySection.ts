import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "utils/useAuth";
import { queryKeys } from "const/query-keys";
import { StudentBasicInfo } from "types/student";

async function getStudentsBySection(
  orgId: string,
  classId: string,
  sectionId: string,
) {
  const response = await axios.get<StudentBasicInfo[]>(
    `/EduSphere/organizations/${orgId}/student-list/?class_id=${classId}&section_id=${sectionId}`,
  );
  return response.data;
}

function useGetStudentsBySection(classId: string, sectionId: string) {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  return useQuery({
    queryKey: queryKeys.student.bySection(orgId, sectionId),
    queryFn: () => getStudentsBySection(orgId, classId, sectionId),
    enabled: !!orgId && !!classId && !!sectionId,
  });
}
export default useGetStudentsBySection;
