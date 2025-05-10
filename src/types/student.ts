import { Address } from "./user";

type User = {
  uuid: string;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  date_joined: string;
  is_active: boolean;
  mobile_no: string;
  date_of_birth: string;
  status: string;
};
export interface StudentBasicInfo {
  uuid: string;
  user_name: string;
  first_name: string;
  last_name: string;
  user_id: string;
  address_id: string;
  class_name: string;
  class_id: string;
  section_name: string;
  section_id: string;
  roll_number: number;
}

export interface StudentDetail {
  uuid: string;
  user: User;
  address: Address;
  blood_group: string;
  class_id: string;
  class_name: string;
  section_id: string;
  section_name: string;
  roll_number: number;
  admission_number: string;
  admission_date: string;
  previous_school: string;
  description: string;
}
