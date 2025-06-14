import {
  createFileRoute,
  Link,
  useNavigate,
  useParams,
} from "@tanstack/react-router";
import { Title, Paper, Group, ActionIcon, Loader, Stack } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconArrowLeft } from "@tabler/icons-react";

import { useUpdateClass, useGetClass } from "api/school-class";
import CreateOrUpdateClass from "components/feature-class/create-update";
import { ClassPayload } from "types/class";

export const Route = createFileRoute("/(app)/admin/class/$classId/update")({
  component: UpdateClass,
});

function UpdateClass() {
  const navigate = useNavigate();
  const { classId = "" } = useParams({ strict: false });

  const { data, isPending: pendingClass } = useGetClass(classId);

  const { mutateAsync, isPending } = useUpdateClass(classId);

  const handleUpdate = (values: ClassPayload) => {
    mutateAsync(values, {
      onSuccess() {
        notifications.show({
          color: "green",
          title: "Success",
          message: `Class ${values.class_id} is updated`,
        });
        navigate({ to: "/admin/class" });
      },
    });
  };

  return (
    <Stack>
      <Group>
        <Link to="/admin/class">
          <ActionIcon variant="gradient" radius="xl">
            <IconArrowLeft />
          </ActionIcon>
        </Link>
        <Title order={2}>Update Class</Title>
      </Group>
      <Paper radius="md" p="xl" withBorder shadow="md">
        {!pendingClass && data ? (
          <CreateOrUpdateClass
            initialValues={data}
            isSubmitting={isPending}
            submitButtonLabel="Update Class"
            onSubmit={handleUpdate}
            isEdit
          />
        ) : (
          <Loader />
        )}
      </Paper>
    </Stack>
  );
}
