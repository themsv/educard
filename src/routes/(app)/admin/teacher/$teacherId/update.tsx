import {
  createFileRoute,
  Link,
  useNavigate,
  useParams,
} from "@tanstack/react-router";
import { Title, Box, Paper, Group, ActionIcon, Loader } from "@mantine/core";
import { notifications } from "@mantine/notifications";

import { TeacherPayload } from "types/teacher";
import useUpdateTeacher from "api/useUpdateTeacher";
import { CreateOrUpdateTeacher } from "components/feature-teacher/create-update";
import useGetTeacher from "api/useGetTeacher";
import { IconArrowLeft } from "@tabler/icons-react";
import { UserRolesEnum } from "types/login";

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
          Update Teacher
        </Title>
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
          />
        ) : (
          <Loader />
        )}
      </Paper>
    </Box>
  );
}
