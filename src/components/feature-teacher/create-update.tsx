import { useEffect } from "react";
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
  Box,
  LoadingOverlay,
} from "@mantine/core";
import { useForm, yupResolver } from "@mantine/form";
import { DateInput } from "@mantine/dates";
import * as Yup from "yup";
import { IconAt, IconNumber91Small } from "@tabler/icons-react";
import dayjs from "dayjs";

import { addressSchema } from "utils/address-schema";
import { useGetLocationByPincode } from "api/useGetLocationByPincode";
import { useGetMasterSubjects } from "api/useGetMasterSubjects";
import { TeacherPayload } from "types/teacher";
import { UserRolesEnum } from "types/login";
import { AddressEnum } from "types/user";

const userSchema = Yup.object().shape({
  first_name: Yup.string().required("First name is required"),
  last_name: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  mobile_no: Yup.string()
    .matches(/^\d{10}$/, "Mobile number must be 10 digits")
    .required("Mobile number is required"),
  date_joined: Yup.string().required("Date joined is required"),
  date_of_birth: Yup.string().required("Date of birth is required"),
  role: Yup.string()
    .oneOf([UserRolesEnum.Teacher]) // Only "TEACHER" is allowed
    .required("Role is required"),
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
  address: Yup.object().shape(addressSchema),
  employee: employeeSchema,
});

type CreateOrUpdateTeacherProps = Readonly<{
  initialValues: TeacherPayload;
  onSubmit: (values: TeacherPayload) => void;
  isSubmitting: boolean;
  submitButtonLabel: string;
  isEdit?: boolean;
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
    mode: "controlled",
    validateInputOnBlur: true,
    initialValues,
  });
  const { data: locationData, isLoading: pendingLocation } =
    useGetLocationByPincode(Number(form.values.address.postal_code));

  useEffect(() => {
    if (locationData) {
      const { City, State } = locationData;
      form.setFieldValue("address.city", City);
      form.setFieldValue("address.state", State);
    } else {
      form.setFieldValue("address.city", "");
      form.setFieldValue("address.state", "");
    }
  }, [locationData]);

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
          label="Mobile Number"
          type="tel"
          leftSection={<IconNumber91Small />}
          placeholder="without extension"
          {...form.getInputProps("user.mobile_no")}
          maxLength={10}
          minLength={10}
        />
        <DateInput
          required
          label="Date Joined"
          {...form.getInputProps("user.date_joined")}
          maxDate={dayjs().format("YYYY-MM-DD")}
          minDate="1950-01-01"
        />
        <DateInput
          required
          label="Date of Birth"
          {...form.getInputProps("user.date_of_birth")}
          maxDate={dayjs().format("YYYY-MM-DD")}
          minDate="1950-01-01"
        />
        <TextInput
          label="Role"
          required
          disabled
          {...form.getInputProps("user.role")}
        />
      </SimpleGrid>
      <Divider label="Address" />
      <Box pos="relative">
        <LoadingOverlay visible={pendingLocation} overlayProps={{ blur: 1 }} />
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
          <NumberInput
            hideControls
            required
            label="Postal Code"
            maxLength={6}
            minLength={6}
            {...form.getInputProps("address.postal_code")}
          />
          <TextInput
            required
            readOnly
            label="Country"
            {...form.getInputProps("address.country")}
          />
          <TextInput
            required
            label="State"
            {...form.getInputProps("address.state")}
            readOnly
          />
          <TextInput
            required
            label="City"
            {...form.getInputProps("address.city")}
            readOnly
          />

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

          <Select
            label="Address Type"
            placeholder="Select address type"
            required
            data={Object.keys(AddressEnum)}
            defaultValue="CURRENT"
            {...form.getInputProps("address.address_type")}
          />
        </SimpleGrid>
      </Box>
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
          <Button variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" loading={isSubmitting} variant="gradient">
            {submitButtonLabel}
          </Button>
        </Group>
      </Center>
    </form>
  );
}
