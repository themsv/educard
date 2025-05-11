import {
  createFileRoute,
  Link,
  useNavigate,
  useParams,
} from "@tanstack/react-router";
import { Title, Box, Paper, Group, ActionIcon, Loader } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconArrowLeft } from "@tabler/icons-react";

import useGetStudent from "api/useGetStudent";
import useUpdateStudent from "api/useUpdateStudents";
import CreateOrUpdateStudent from "components/feature-student/create-update";
import { StudentPayload } from "types/student";
import { UserRolesEnum } from "types/login";

export const Route = createFileRoute("/(app)/admin/student/$studentId/update")({
  component: UpdateStudent,
});

function UpdateStudent() {
  const navigate = useNavigate();
  const { studentId = "" } = useParams({ strict: false });
  const { data, isPending: pendingStudent } = useGetStudent(studentId);

  const { mutateAsync, isPending } = useUpdateStudent(studentId);

  const handleUpdate = (values: StudentPayload) => {
    mutateAsync(values, {
      onSuccess() {
        notifications.show({
          color: "green",
          title: "Success",
          message: `Student ${values.student_info.user.email} is updated`,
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
          Update Student
        </Title>
      </Group>
      <Paper radius="md" p="xl" withBorder shadow="md">
        {!pendingStudent && data ? (
          <CreateOrUpdateStudent
            //NOTE: I know its a very dirty way, this is best I could do
            initialValues={{
              class_id: data.class_id,
              section_id: data.section_id,
              student_info: {
                address: data.address,
                user: { ...data.user, role: UserRolesEnum.Student },
                blood_group: data.blood_group,
                roll_number: data.roll_number,
                admission_number: data.admission_number,
                admission_date: data.admission_date,
                previous_school: data.previous_school,
                description: data.description,
              },
            }}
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
