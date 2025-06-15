import dayjs from "dayjs";
import * as yup from "yup";
import { addressSchema } from "utils/address-schema";
import { Address, AddressEnum } from "./user";

export interface RegisterPayload extends Address {
  role: "Admin";
  first_name: string;
  last_name: string;
  email: string;
  date_of_birth: string;
  date_joined: string;
  mobile_no: string;
  password: string;
  password2: string;
  name: string;
  approxmiate_students: string;
  ext_no: string;
  org_mobile_no: string;
  org_email_id: string;
  land_line_number?: string;
  admin_image?: File;
  admin_signature?: File;
  organization_images?: File[]; // Assuming multiple files
}

export const registerInitialValues = {
  role: "Admin",
  first_name: "",
  last_name: "",
  email: "",
  date_of_birth: "",
  date_joined: dayjs().format("YYYY-MM-DD"),
  mobile_no: "",
  password: "",
  password2: "",
  address_line_1: "",
  address_line_2: "",
  street: "",
  city: "",
  state: "",
  country: "INDIA",
  postal_code: "",
  address_type: AddressEnum.PERMANENT,
  name: "",
  approxmiate_students: "",
  ext_no: "080",
  org_mobile_no: "",
  org_email_id: "",
  land_line_number: "",
  admin_image: undefined,
  admin_signature: undefined,
  organization_images: undefined,
} satisfies RegisterPayload;

export const registerSchema = yup.object().shape({
  role: yup.string().oneOf(["Admin"]).required(),
  first_name: yup.string().min(3).required(),
  last_name: yup.string().min(3).required(),
  email: yup.string().email().required(),
  date_of_birth: yup.string().required(),
  date_joined: yup.string().required(),
  mobile_no: yup.string().length(10).required(),
  password: yup
    .string()
    .min(8)
    .matches(/^(?!\d+$).*/, "Password cannot be all numbers")
    .required(),
  password2: yup
    .string()
    .required()
    .oneOf([yup.ref("password")], "Passwords don't match"),

  ...addressSchema,

  name: yup.string().min(3).required(),
  ext_no: yup.string().min(2).required(),
  approxmiate_students: yup.string().required(),
  org_mobile_no: yup.string().length(10).required(),
  org_email_id: yup.string().email().required(),
  land_line_number: yup.string().optional(),
  admin_image: yup.mixed().optional(),
  admin_signature: yup.mixed().optional(),
  organization_images: yup.mixed().optional(),
});

export const registerStepFields = [
  [
    "first_name",
    "last_name",
    "email",
    "date_of_birth",
    "date_joined",
    "mobile_no",
    "password",
    "password2",
  ],
  [
    "name",
    "ext_no",
    "org_mobile_no",
    "org_email_id",
    "land_line_number",
    "approxmiate_students",
  ],
  [
    "address_line_1",
    "address_line_2",
    "street",
    "city",
    "state",
    "country",
    "postal_code",
    "address_type",
  ],
  ["admin_image", "admin_signature", "organization_images"],
];
