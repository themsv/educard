import { createLazyFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Title, Box, Paper, Group, ActionIcon } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconArrowLeft } from "@tabler/icons-react";

import { useCreateStudent } from "api/student";
import CreateOrUpdateStudent from "components/feature-student/create-update";
import { StudentPayload } from "types/student";
import { UserRolesEnum } from "types/login";
import { AddressEnum } from "types/user";
import dayjs from "dayjs";

export const Route = createLazyFileRoute("/(app)/admin/student/create")({
  component: CreateStudent,
});

const initialValues = {
  class_id: "",
  section_id: "",
  student_info: {
    user: {
      first_name: "",
      last_name: "",
      email: "",
      mobile_no: "",
      date_of_birth: "",
      date_joined: dayjs().format("YYYY-MM-DD"),
      role: UserRolesEnum.Student,
    },
    address: {
      address_line_1: "",
      address_line_2: "",
      street: "",
      city: "",
      state: "",
      country: "India",
      postal_code: "",
      address_type: AddressEnum.PERMANENT,
    },
    blood_group: "",
    roll_number: 2025, // Can be number input, but as a string for controlled input
    admission_number: 2025,
    admission_date: "",
    previous_school: "",
    description: "",
  },
};
function CreateStudent() {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useCreateStudent();

  const handleCreate = (values: StudentPayload) => {
    mutateAsync(values, {
      onSuccess() {
        notifications.show({
          color: "green",
          title: "Success",
          message: `Student ${values.student_info.user.email} has been created`,
        });
        navigate({ to: "/admin/student" });
      },
    });
  };

  return (
    <Box>
      <Group>
        <ActionIcon
          component={Link}
          to="/admin/student"
          variant="gradient"
          radius="xl"
        >
          <IconArrowLeft />
        </ActionIcon>
        <Title order={2} mb="md">
          Add new Student
        </Title>
      </Group>
      <Paper radius="md" p="xl" withBorder shadow="md">
        <CreateOrUpdateStudent
          initialValues={initialValues}
          isSubmitting={isPending}
          submitButtonLabel="Create Student"
          onSubmit={handleCreate}
        />
      </Paper>
    </Box>
  );
}
