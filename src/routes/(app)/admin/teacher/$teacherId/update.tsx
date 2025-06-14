import {
  createFileRoute,
  Link,
  useNavigate,
  useParams,
} from "@tanstack/react-router";
import { Title, Paper, Group, ActionIcon, Loader, Stack } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconArrowLeft } from "@tabler/icons-react";

import { useUpdateTeacher, useGetTeacher } from "api/teacher";
import { CreateOrUpdateTeacher } from "components/feature-teacher/create-update";
import { UserRolesEnum } from "types/login";
import { TeacherPayload } from "types/teacher";

export const Route = createFileRoute("/(app)/admin/teacher/$teacherId/update")({
  component: RouteComponent,
  //   loader: async ({ params, context }) => {
  //     if (!params.teacherId) return null;
  //     // Fetch teacher data by ID and return
  //     context.queryClient.ensureQueryData(getTeacherOptions(context.));
  //   },
});

function RouteComponent() {
  const { teacherId = "" } = useParams({ strict: false });
  const { data, isPending: pendingTeacherData } = useGetTeacher(teacherId);
  const navigate = useNavigate();
  //NOTE: Dirty way of passing ""
  const { mutateAsync, isPending } = useUpdateTeacher(data?.uuid ?? "");

  const handleUpdate = (values: TeacherPayload) => {
    mutateAsync(values, {
      onSuccess() {
        notifications.show({
          color: "green",
          title: "Success",
          message: `${values.user.email} is updated!`,
        });
        navigate({ to: "/admin/teacher" });
      },
    });
  };

  return (
    <Stack>
      <Group>
        <Link to="/admin/teacher">
          <ActionIcon variant="gradient" radius="xl">
            <IconArrowLeft />
          </ActionIcon>
        </Link>
        <Title order={2}>Update Teacher</Title>
      </Group>

      <Paper radius="md" p="xl" withBorder shadow="md">
        {!pendingTeacherData && data ? (
          <CreateOrUpdateTeacher
            initialValues={{
              ...data,
              user: { ...data.user, role: UserRolesEnum.Teacher },
            }}
            isSubmitting={isPending}
            onSubmit={handleUpdate}
            submitButtonLabel="Update"
            isEdit
          />
        ) : (
          <Loader />
        )}
      </Paper>
    </Stack>
  );
}
