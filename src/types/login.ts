import { UserInfo } from "./user";

export type Credentials = { username: string; password: string };

export type LoginResponse = {
  access: string;
  refresh: string;
  role: USER_ROLE;
  user_data: UserInfo;
};

export const UserRolesEnum = {
  Admin: "ADMIN",
  SuperAdmin: "SUPERADMIN",
  Student: "STUDENT",
  Teacher: "TEACHER",
} as const;

export type USER_ROLE = (typeof UserRolesEnum)[keyof typeof UserRolesEnum];
