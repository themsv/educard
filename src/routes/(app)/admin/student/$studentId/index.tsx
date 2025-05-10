import { createFileRoute, useParams } from "@tanstack/react-router";
import {
  Divider,
  Group,
  Loader,
  Paper,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { IconUser } from "@tabler/icons-react";
import useGetStudent from "api/useGetStudent";

export const Route = createFileRoute("/(app)/admin/student/$studentId/")({
  component: ViewStudent,
});

function ViewStudent() {
  const { studentId = "" } = useParams({ strict: false });
  const { data, isPending } = useGetStudent(studentId);

  return (
    <Paper p="xl" shadow="md" radius="md" withBorder>
      {!isPending && data ? (
        <Stack>
          <Group align="center" mb="md">
            <IconUser size={32} />
            <Title order={3}>
              {data?.user.first_name} {data?.user.last_name}
            </Title>
          </Group>
          <Divider my="sm" label="Personal Info" labelPosition="left" />
          <Stack>
            <Text>
              <strong>Username:</strong> {data?.user.username}
            </Text>
            <Text>
              <strong>Email:</strong> {data?.user.email}
            </Text>
            <Text>
              <strong>Mobile:</strong> {data?.user.mobile_no}
            </Text>
            <Text>
              <strong>Date of Birth:</strong> {data?.user.date_of_birth}
            </Text>
            <Text>
              <strong>Blood Group:</strong> {data.blood_group}
            </Text>
          </Stack>
          <Divider my="sm" label="Academic Info" labelPosition="left" />
          <Stack>
            <Text>
              <strong>Admission No:</strong> {data?.admission_number}
            </Text>
            <Text>
              <strong>Admission Date:</strong> {data?.admission_date}
            </Text>
            <Text>
              <strong>Class:</strong> {data?.class_name}
            </Text>
            <Text>
              <strong>Section:</strong> {data?.section_name}
            </Text>
            <Text>
              <strong>Roll No:</strong> {data?.roll_number}
            </Text>
            <Text>
              <strong>Previous School:</strong> {data?.previous_school}
            </Text>
            <Text>
              <strong>Description:</strong> {data?.description}
            </Text>
          </Stack>
          <Divider my="sm" label="Address Info" labelPosition="left" />
          <Stack>
            <Text>
              {data?.address.address_line_1}
              {data?.address.address_line_2 &&
                `, ${data?.address.address_line_2}`}
            </Text>
            <Text>
              {data?.address.street}, {data?.address.city},{" "}
              {data?.address.state} – {data?.address.postal_code}
            </Text>
            <Text>{data?.address.country}</Text>
          </Stack>
        </Stack>
      ) : (
        <Loader />
      )}
    </Paper>
  );
}
