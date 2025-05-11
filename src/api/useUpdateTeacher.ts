import { useMutation } from "@tanstack/react-query";
import axios from "axios";

import { mutationKeys } from "const/query-keys";
import { TeacherPayload } from "types/teacher";
import useAuth from "utils/useAuth";

async function updateTeacher(
  orgId: string,
  teacherId: string,
  values: TeacherPayload,
) {
  const response = await axios.patch(
    `/EduSphere/organizations/${orgId}/teachers/${teacherId}/`,
    {
      teachers: [values],
    },
  );
  return response.data;
}

function useUpdateTeacher(teacherId: string) {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";

  if (!orgId || !teacherId) {
    throw new Error("Missing organization or teacher ID");
  }
  return useMutation({
    mutationKey: mutationKeys.crud(orgId, "teacher", "update"),
    mutationFn: (payload: TeacherPayload) =>
      updateTeacher(orgId, teacherId, payload),
  });
}

export default useUpdateTeacher;
