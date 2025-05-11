import {
  createFileRoute,
  Link,
  useNavigate,
  useParams,
} from "@tanstack/react-router";
import { Title, Box, Paper, Group, ActionIcon, Loader } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconArrowLeft } from "@tabler/icons-react";

import useUpdateClass from "api/useUpdateClass";
import useGetClass from "api/useGetClass";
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
          Update Class
        </Title>
      </Group>
      <Paper radius="md" p="xl" withBorder shadow="md">
        {!pendingClass && data ? (
          <CreateOrUpdateClass
            initialValues={data}
            isSubmitting={isPending}
            submitButtonLabel="Update Class"
            onSubmit={handleUpdate}
          />
        ) : (
          <Loader />
        )}
      </Paper>
    </Box>
  );
}
