import { TeacherPayload } from "types/teacher";

export function formToPayload(values: TeacherPayload) {
  return {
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
      type: values.address_type,
    },
    employee: {
      employee_id: values.employee_id,
      department: values.department,
      specialization: values.specialization,
    },
  };
}
