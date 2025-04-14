export type UserInfo = {
  uuid: string;
  first_name: string;
  last_name: string;
  gender: string;
  dob: string;
  email: string;
  mobile_no: string;
  alt_mobile_no: string;
  org_id: string;
  address: Address;
  profile_image: string; // Consider making this a URL string instead of base64
  is_verified: boolean;
  is_active: boolean;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
};

export type Address = {
  house_no: string;
  street: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
};
