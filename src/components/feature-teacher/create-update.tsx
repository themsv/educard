import {
  Button,
  SimpleGrid,
  TextInput,
  NumberInput,
  Select,
  Divider,
  Center,
  Group,
  Loader,
} from "@mantine/core";
import { useForm, yupResolver } from "@mantine/form";
import * as Yup from "yup";
import {
  IconAt,
  IconCalendarTime,
  IconNumber91Small,
} from "@tabler/icons-react";

import { indianStates } from "const/india-states";
import { TeacherPayload } from "types/teacher";
import { UserRolesEnum } from "types/login";
import { useGetMasterSubjects } from "api/useGetMasterSubjects";
import { AddressEnum } from "types/user";

const userSchema = Yup.object().shape({
  first_name: Yup.string().required("First name is required"),
  last_name: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  date_joined: Yup.string().required("Date joined is required"),
  mobile_no: Yup.string()
    .matches(/^\d{10}$/, "Mobile number must be 10 digits")
    .required("Mobile number is required"),
  date_of_birth: Yup.string().required("Date of birth is required"),
  role: Yup.string()
    .oneOf([UserRolesEnum.Teacher]) // Only "TEACHER" is allowed
    .required("Role is required"),
});

const addressSchema = Yup.object().shape({
  address_line_1: Yup.string().required("Address Line 1 is required"),
  address_line_2: Yup.string(),
  street: Yup.string().required("Street is required"),
  city: Yup.string().required("City is required"),
  state: Yup.string().required("State is required"),
  country: Yup.string().required("Country is required"),
  postal_code: Yup.string()
    .matches(/^\d{5,6}$/, "Postal code must be 5 or 6 digits")
    .required("Postal code is required"),
  address_type: Yup.string()
    .oneOf(["CURRENT", "PERMANENT"])
    .required("Address type is required"),
});

const employeeSchema = Yup.object().shape({
  employee_id: Yup.string().required("Employee ID is required"),
  department: Yup.string()
    .oneOf(["TEACHING", "ADMINISTRATION", "SUPPORT"])
    .required("Department is required"),
  specialization: Yup.string().required("Specialization is required"),
  designation: Yup.string().required("Designation is required"),
});

// Final schema matching TeacherPayload
const schema = Yup.object().shape({
  user: userSchema,
  address: addressSchema,
  employee: employeeSchema,
});

type CreateOrUpdateTeacherProps = Readonly<{
  initialValues: TeacherPayload;
  onSubmit: (values: TeacherPayload) => void;
  isSubmitting: boolean;
  submitButtonLabel: string;
}>;

export function CreateOrUpdateTeacher({
  initialValues,
  onSubmit,
  isSubmitting,
  submitButtonLabel,
}: CreateOrUpdateTeacherProps) {
  const { data: subjects, isPending: pendingSubjects } = useGetMasterSubjects();
  const form = useForm<TeacherPayload>({
    validate: yupResolver(schema),
    mode: "uncontrolled",
    validateInputOnBlur: true,
    initialValues,
  });
  return (
    <form onSubmit={form.onSubmit(onSubmit)}>
      <Divider label="Personal Information" />
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
        <TextInput
          label="First Name"
          required
          {...form.getInputProps("user.first_name")}
        />
        <TextInput
          label="Last Name"
          required
          {...form.getInputProps("user.last_name")}
        />
        <TextInput
          label="Email"
          required
          {...form.getInputProps("user.email")}
          leftSection={<IconAt size={18} />}
        />
        <NumberInput
          hideControls
          required
          label="Mobile No"
          type="tel"
          leftSection={<IconNumber91Small />}
          placeholder="without extension"
          {...form.getInputProps("user.mobile_no")}
        />
        <TextInput
          required
          label="Date Joined"
          type="date"
          {...form.getInputProps("user.date_joined")}
          leftSection={<IconCalendarTime size={18} />}
        />
        <TextInput
          required
          label="Date of Birth"
          type="date"
          {...form.getInputProps("user.date_of_birth")}
          leftSection={<IconCalendarTime size={18} />}
        />
        <Select
          label="Role"
          data={[{ value: "TEACHER", label: "Teacher" }]}
          defaultValue="TEACHER"
          disabled
          {...form.getInputProps("user.role")}
        />
      </SimpleGrid>
      <Divider label="Address" />
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
        <TextInput
          required
          label="Address Line 1"
          {...form.getInputProps("address.address_line_1")}
        />
        <TextInput
          label="Address Line 2"
          {...form.getInputProps("address.address_line_2")}
        />
        <TextInput
          required
          label="Street"
          {...form.getInputProps("address.street")}
        />
        <TextInput
          required
          label="City"
          {...form.getInputProps("address.city")}
        />
        <Select
          required
          label="State"
          data={indianStates}
          searchable
          {...form.getInputProps("address.state")}
        />
        <TextInput
          required
          readOnly
          label="Country"
          {...form.getInputProps("address.country")}
        />
        <NumberInput
          hideControls
          required
          label="Postal Code"
          {...form.getInputProps("address.postal_code")}
        />
        <Select
          label="Address Type"
          placeholder="Select address type"
          required
          data={Object.keys(AddressEnum)}
          defaultValue="CURRENT"
          {...form.getInputProps("address.address_type")}
        />
      </SimpleGrid>
      <Divider label="Employee Information" />
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
        <TextInput
          label="Employee ID"
          required
          {...form.getInputProps("employee.employee_id")}
        />
        <Select
          label="Department"
          placeholder="Select department"
          required
          data={[
            { value: "TEACHING", label: "Teaching" },
            { value: "ADMINISTRATION", label: "Administration" },
            { value: "SUPPORT", label: "Support Staff" },
          ]}
          defaultValue="TEACHING"
          {...form.getInputProps("employee.department")}
        />
        <Select
          label="Specialization"
          required
          data={subjects?.map((sub) => ({
            label: sub.name,
            value: sub.name,
          }))}
          rightSection={pendingSubjects && <Loader size="sm" />}
          {...form.getInputProps("employee.specialization")}
        />
        <TextInput
          label="Designation"
          required
          {...form.getInputProps("employee.designation")}
        />
      </SimpleGrid>
      <Center>
        <Group mt="md">
          <Button variant="outline">Reset</Button>
          <Button type="submit" loading={isSubmitting} variant="gradient">
            {submitButtonLabel}
          </Button>
        </Group>
      </Center>
    </form>
  );
}
