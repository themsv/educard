import { Address, UserInfoBase } from "./user";

//GRID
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

export interface StudentInfoBase extends UserInfoBase {
  role: "STUDENT";
}
export interface StudentPayload {
  class_id: string;
  section_id: string;

  student_info: {
    address: Address;

    user: StudentInfoBase;

    blood_group: string;
    roll_number: number;
    admission_number: number;
    admission_date: string;
    previous_school: string;
    description: string;
  };
}

interface StudentInfo extends StudentInfoBase {
  uuid: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  username: string;
}

export interface StudentDetail {
  uuid: string;
  user: StudentInfo;
  address: Address;

  blood_group: string;
  roll_number: number;
  admission_number: number;
  admission_date: string;
  previous_school: string;
  description: string;

  class_id: string;
  class_name: string;
  section_id: string;
  section_name: string;
}
