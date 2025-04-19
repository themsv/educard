import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Button,
  SimpleGrid,
  TextInput,
  Title,
  Box,
  Paper,
  NumberInput,
  Select,
  Divider,
  Center,
  Group,
  Loader,
} from "@mantine/core";
import { useForm, yupResolver } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import * as Yup from "yup";
import {
  IconAt,
  IconCalendarTime,
  IconNumber91Small,
} from "@tabler/icons-react";
import { indianStates } from "const/india-states";
import { TeacherPayload } from "types/teacher";
import { UserRolesEnum } from "types/login";
import useCreateTeacher from "api/useCreateTeacher";
import { useGetMasterSubjects } from "api/useGetMasterSubjects";

export const Route = createFileRoute("/(app)/admin/teacher/create")({
  component: CreateTeacher,
});

const initialValues: TeacherPayload = {
  // User information
  first_name: "",
  last_name: "",
  email: "",
  mobile_no: "",
  date_joined: "",
  date_of_birth: "",
  role: UserRolesEnum.Teacher,

  // Address information
  address_line1: "",
  address_line2: "",
  street: "",
  city: "",
  state: "",
  country: "India",
  postal_code: "",
  type: "CURRENT",

  // Employee information
  employee_id: "",
  department: "TEACHING",
  specilization: "",
};
const schema = Yup.object().shape({
  // User information
  first_name: Yup.string().required("First name is required"),
  last_name: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  mobile_no: Yup.string()
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
    .required("Mobile number is required"),
  date_joined: Yup.string().required(),
  date_of_birth: Yup.string().required("Date of birth is required"),
  role: Yup.string().oneOf(Object.keys(UserRolesEnum)).required(),

  // Address information
  address_line1: Yup.string().required("Address Line 1 is required"),
  address_line2: Yup.string(),
  street: Yup.string().required("Street is required"),
  city: Yup.string().required("City is required"),
  state: Yup.string().required("State is required"),
  country: Yup.string().required("Country is required"),
  postal_code: Yup.string()
    .matches(/^[0-9]{5,6}$/, "Postal code must be 5 or 6 digits")
    .required("Postal code is required"),
  type: Yup.string().oneOf(["CURRENT", "PERMANENT"]).required(),

  // Employee information
  employee_id: Yup.string().required("Employee ID is required"),
  department: Yup.string()
    .oneOf(["TEACHING", "ADMINISTRATION", "SUPPORT"])
    .required(),
  specilization: Yup.string().required("Specialization is required"),
});

function CreateTeacher() {
  const navigate = useNavigate();

  const { data: subjects, isPending: pendingSubjects } = useGetMasterSubjects();

  const { mutateAsync, isPending } = useCreateTeacher();

  const form = useForm<TeacherPayload>({
    validate: yupResolver(schema),
    mode: "uncontrolled",
    validateInputOnBlur: true,
    initialValues: initialValues,
  });

  const handleCreateTeacher = (values: TeacherPayload) => {
    mutateAsync(values, {
      onSuccess() {
        notifications.show({
          color: "green",
          title: "",
          message: "",
        });
        navigate({ to: "/admin/teacher" });
      },
    });
  };

  return (
    <Box>
      <Title order={2} mb="md" ta="center">
        Add new Teacher
      </Title>

      <Paper radius="md" p="xl" withBorder shadow="md">
        <form onSubmit={form.onSubmit(handleCreateTeacher)}>
          <Divider label="Personal Information" />
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
            <TextInput
              label="First Name"
              required
              {...form.getInputProps("first_name")}
            />
            <TextInput
              label="Last Name"
              required
              {...form.getInputProps("last_name")}
            />
            <TextInput
              label="Email"
              required
              {...form.getInputProps("email")}
              leftSection={<IconAt size={18} />}
            />
            <NumberInput
              hideControls
              required
              label="Mobile No"
              type="tel"
              leftSection={<IconNumber91Small />}
              placeholder="without extension"
              {...form.getInputProps("mobile_no")}
            />
            <TextInput
              required
              label="Date Joined"
              type="date"
              {...form.getInputProps("date_joined")}
              leftSection={<IconCalendarTime size={18} />}
            />
            <TextInput
              required
              label="Date of Birth"
              type="date"
              {...form.getInputProps("date_of_birth")}
              leftSection={<IconCalendarTime size={18} />}
            />

            <Select
              label="Role"
              data={[{ value: "Teacher", label: "Teacher" }]}
              defaultValue="Teacher"
              disabled
              {...form.getInputProps("role")}
            />
          </SimpleGrid>
          <Divider label="Address" />
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
            <TextInput
              required
              label="Address Line 1"
              {...form.getInputProps("address_line1")}
            />
            <TextInput
              label="Address Line 2"
              {...form.getInputProps("address_line2")}
            />
            <TextInput
              required
              label="Street"
              {...form.getInputProps("street")}
            />
            <TextInput required label="City" {...form.getInputProps("city")} />
            <Select
              required
              label="State"
              data={indianStates}
              searchable
              {...form.getInputProps("state")}
            />
            <TextInput
              required
              readOnly
              label="Country"
              {...form.getInputProps("country")}
            />
            <NumberInput
              hideControls
              required
              label="Postal Code"
              {...form.getInputProps("postal_code")}
            />
            <Select
              label="Address Type"
              placeholder="Select address type"
              required
              data={[
                { value: "CURRENT", label: "Current" },
                { value: "PERMANENT", label: "Permanent" },
              ]}
              defaultValue="CURRENT"
              {...form.getInputProps("type")}
            />
          </SimpleGrid>
          <Divider label="Employee Information" />
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
            <TextInput
              label="Employee ID"
              required
              {...form.getInputProps("employee_id")}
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
              {...form.getInputProps("department")}
            />
            <Select
              label="Specialization"
              required
              data={subjects?.map((sub) => ({
                label: sub.name,
                value: sub.name,
              }))}
              rightSection={pendingSubjects && <Loader size="sm" />}
              {...form.getInputProps("specilization")}
            />
          </SimpleGrid>
          <Center>
            <Group mt="md">
              <Button variant="outline">Reset</Button>
              <Button type="submit" loading={isPending} variant="gradient">
                Create
              </Button>
            </Group>
          </Center>
        </form>
      </Paper>
    </Box>
  );
}
