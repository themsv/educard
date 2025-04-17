import { Address } from "./user";

export interface TeacherBase {
  uuid: string;
  employee_id: string;
  specialization: string;
  organization_id: string;
  user_name: string;
  email: string;
}

export interface Person {
  first_name: string;
  last_name: string;
  email: string;
  phone_number?: string; // mobile_no vs phone_number conflict
  address: Address;
}

export interface Teacher extends TeacherBase, Person {
  classes_taught: string[];
  subjects_taught: string[];
}
