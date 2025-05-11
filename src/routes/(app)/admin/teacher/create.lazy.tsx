import { createLazyFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Title, Box, Paper, Group, ActionIcon } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconArrowLeft } from "@tabler/icons-react";
import dayjs from "dayjs";

import useCreateTeacher from "api/teacher/useCreateTeacher";
import { CreateOrUpdateTeacher } from "components/feature-teacher/create-update";
import { TeacherPayload } from "types/teacher";
import { UserRolesEnum } from "types/login";

export const Route = createLazyFileRoute("/(app)/admin/teacher/create")({
  component: CreateTeacher,
});

const initialValues: TeacherPayload = {
  user: {
    first_name: "",
    last_name: "",
    email: "",
    mobile_no: "",
    date_joined: dayjs().format("YYYY-MM-DD"),
    date_of_birth: "",
    role: UserRolesEnum.Teacher,
  },

  address: {
    // Address information
    address_line_1: "",
    address_line_2: "",
    street: "",
    city: "",
    state: "",
    country: "India",
    postal_code: "",
    address_type: "CURRENT",
  },

  // Employee information
  employee: {
    employee_id: "",
    department: "TEACHING",
    specialization: "",
    designation: "Asst. Professor",
  },
};

function CreateTeacher() {
  const navigate = useNavigate();

  const { mutateAsync, isPending } = useCreateTeacher();

  const handleCreate = (values: TeacherPayload) => {
    mutateAsync(values, {
      onSuccess() {
        notifications.show({
          color: "green",
          title: "Success",
          message: `Teacher with ${values.user.email} is created successfully.`,
        });
        navigate({ to: "/admin/teacher" });
      },
    });
  };

  return (
    <Box>
      <Group>
        <ActionIcon
          component={Link}
          to="/admin/teacher"
          variant="gradient"
          radius="xl"
        >
          <IconArrowLeft />
        </ActionIcon>
        <Title order={2} mb="md">
          Add new Teacher
        </Title>
      </Group>
      <Paper radius="md" p="xl" withBorder shadow="md">
        <CreateOrUpdateTeacher
          initialValues={initialValues}
          isSubmitting={isPending}
          onSubmit={handleCreate}
          submitButtonLabel="Create"
        />
      </Paper>
    </Box>
  );
}
