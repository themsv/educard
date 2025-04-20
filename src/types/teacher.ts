import { USER_ROLE } from "./login";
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

export interface TeacherDetail extends TeacherBase, Person {
  classes_taught: string[];
  subjects_taught: string[];
}

export interface TeacherPayload extends Address {
  //meta
  uuid: string; //ignored
  // User information
  first_name: string;
  last_name: string;
  email: string;
  mobile_no: string;
  date_joined: string;
  date_of_birth: string;
  role: USER_ROLE;

  // Employee information
  employee_id: string;
  department: "TEACHING" | "NON-TEACHING"; // ENUM
  specialization: string;
}
