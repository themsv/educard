import { USER_ROLE } from "./login";

export interface UserInfoBase {
  first_name: string;
  last_name: string;
  email: string;
  mobile_no: string;
  date_of_birth: string;
  date_joined: string;
}
export interface UserInfo extends UserInfoBase {
  uuid: string;

  role: USER_ROLE;
  address: Address;
  profile_image: string | null;
  organization: string; // orgId
}

export type Address = {
  address_line_1: string;
  address_line_2: string;
  street: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;
  address_type: AddressType;
};

export const AddressEnum = {
  CURRENT: "CURRENT",
  PERMANENT: "PERMANENT",
} as const;

export type AddressType = keyof typeof AddressEnum;
