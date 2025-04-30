import { Address } from "./user";

export interface TeacherInfoBase {
  first_name: string;
  last_name: string;
  email: string;
  date_joined: string;
  mobile_no: string;
  date_of_birth: string;
  role: "TEACHER";
}

export interface EmployeeInfoBase {
  employee_id: string;
  department: string;
  specialization: string;
  designation: string;
}

export interface TeacherPayload {
  user: TeacherInfoBase;
  address: Address;
  employee: EmployeeInfoBase;
}

interface EmployeeInfo extends EmployeeInfoBase {
  uuid: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
}
interface TeacherInfo extends TeacherInfoBase {
  uuid: string;
  username: string;
  is_admin: boolean;
  is_active: boolean;
  is_staff: boolean;
  is_superuser: boolean;
  status: "PENDING";
}

export interface TeacherDetail {
  uuid: string;
  organization_id: string;
  user: TeacherInfo;
  address: Address;
  employee: EmployeeInfo;
}
