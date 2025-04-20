import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys } from "const/query-keys";
import { TeacherPayload } from "types/teacher";
import { formToPayload } from "utils/transform-teacher";
import useAuth from "utils/useAuth";

async function createTeacher(orgId: string, values: TeacherPayload) {
  const response = await axios.post(
    `/EduSphere/organizations/${orgId}/teachers/`,
    {
      teachers: [formToPayload(values)],
    },
  );
  return response.data;
}

function useCreateTeacher() {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  return useMutation({
    mutationKey: mutationKeys.crud(orgId, "teacher", "create"),
    mutationFn: (payload: TeacherPayload) => createTeacher(orgId, payload),
  });
}

export default useCreateTeacher;
