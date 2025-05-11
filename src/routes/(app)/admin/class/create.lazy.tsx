import { createLazyFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Title, Box, Paper, Group, ActionIcon } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconArrowLeft } from "@tabler/icons-react";

import { useCreateClass } from "api/school-class/";
import CreateOrUpdateClass from "components/feature-class/create-update";
import { ClassPayload } from "types/class";

export const Route = createLazyFileRoute("/(app)/admin/class/create")({
  component: CreateClass,
});

const initialValues = {
  class_id: 8,
  info: "",
  class_teacher_id: "",
  sections: [
    {
      section_name: "Section A",
      info: "",
      section_teacher_id: "",
    },
  ],
};

function CreateClass() {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useCreateClass();

  const handleCreate = (values: ClassPayload) => {
    mutateAsync(values, {
      onSuccess() {
        notifications.show({
          color: "green",
          title: "Success",
          message: `${values.class_id} has been created`,
        });
        navigate({ to: "/admin/class" });
      },
    });
  };
  return (
    <Box>
      <Group>
        <ActionIcon
          component={Link}
          to="/admin/class"
          variant="gradient"
          radius="xl"
        >
          <IconArrowLeft />
        </ActionIcon>
        <Title order={2} mb="md">
          Add new Class
        </Title>
      </Group>
      <Paper radius="md" p="xl" withBorder shadow="md">
        <CreateOrUpdateClass
          initialValues={initialValues}
          isSubmitting={isPending}
          submitButtonLabel="Create Class"
          onSubmit={handleCreate}
        />
      </Paper>
    </Box>
  );
}
