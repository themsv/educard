import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Title, Box, Paper, Group, ActionIcon } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconArrowLeft } from "@tabler/icons-react";

import { TeacherPayload } from "types/teacher";
import { UserRolesEnum } from "types/login";
import useCreateTeacher from "api/useCreateTeacher";
import { CreateOrUpdateTeacher } from "components/feature-teacher/create-update";

export const Route = createFileRoute("/(app)/admin/teacher/create")({
  component: CreateTeacher,
});

const initialValues: TeacherPayload = {
  //meta
  uuid: "",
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
  address_type: "CURRENT",

  // Employee information
  employee_id: "",
  department: "TEACHING",
  specialization: "",
};

function CreateTeacher() {
  const navigate = useNavigate();

  const { mutateAsync, isPending } = useCreateTeacher();

  const handleCreate = (values: TeacherPayload) => {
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
