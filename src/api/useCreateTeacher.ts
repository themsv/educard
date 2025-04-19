import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { mutationKeys } from "const/query-keys";
import { TeacherPayload } from "types/teacher";
import useAuth from "utils/useAuth";

async function createTeacher(orgId: string, values: TeacherPayload) {
  const response = await axios.post(
    `/EduSphere/organizations/${orgId}/teachers/`,
    {
      teachers: [
        {
          user: {
            first_name: values.first_name,
            last_name: values.last_name,
            email: values.email,
            mobile_no: values.mobile_no,
            date_of_birth: values.date_of_birth,
            role: values.role,
          },
          address: {
            address_line1: values.address_line1,
            address_line2: values.address_line2,
            street: values.street,
            city: values.city,
            state: values.state,
            country: values.country,
            postal_code: values.postal_code,
            type: values.type,
          },
          employee: {
            employee_id: values.employee_id,
            department: values.department,
            specilization: values.specilization,
          },
        },
      ],
    },
  );
  return response.data;
}

function useCreateTeacher() {
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  return useMutation({
    mutationKey: mutationKeys.create("teacher"),
    mutationFn: (payload: TeacherPayload) => createTeacher(orgId, payload),
  });
}

export default useCreateTeacher;
