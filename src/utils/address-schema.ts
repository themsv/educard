import { AddressEnum } from "types/user";
import * as Yup from "yup";

export const addressSchema = {
  address_line_1: Yup.string().required("Address Line 1 is required"),
  address_line_2: Yup.string(),
  street: Yup.string().required("Street is required"),
  city: Yup.string().required("City is required"),
  state: Yup.string().required("State is required"),
  country: Yup.string().required("Country is required"),
  postal_code: Yup.string()
    .matches(/^\d{6}$/, "Postal code must 6 digits")
    .required("Postal code is required"),
  address_type: Yup.string()
    .oneOf(Object.keys(AddressEnum))
    .required("Address type is required"),
};
