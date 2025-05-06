import { createFileRoute, useParams } from "@tanstack/react-router";
import { Box, Title, Text, Paper, Divider, Stack, Loader } from "@mantine/core";
import useGetTeacher from "api/useGetTeacher";

export const Route = createFileRoute("/(app)/admin/teacher/$teacherId/")({
  component: ViewTeacher,
});

function ViewTeacher() {
  const { teacherId = "" } = useParams({ strict: false });
  const { data, isPending } = useGetTeacher(teacherId);

  return (
    <Paper p="xl" shadow="md" radius="md" withBorder>
      {!isPending && data ? (
        <Stack>
          <Box>
            <Title order={3}>Personal Details</Title>
            <Divider my="sm" />
            <Text>
              <strong>Name:</strong> {data?.user?.first_name}{" "}
              {data?.user?.last_name}
            </Text>
            <Text>
              <strong>Email:</strong> {data?.user?.email}
            </Text>
            <Text>
              <strong>Username:</strong> {data?.user?.username}
            </Text>
            <Text>
              <strong>Mobile:</strong> {data?.user?.mobile_no}
            </Text>
            <Text>
              <strong>Date of Birth:</strong> {data?.user?.date_of_birth}
            </Text>
            <Text>
              <strong>Status:</strong> {data?.user?.status}
            </Text>
          </Box>

          <Box>
            <Title order={3}>Address</Title>
            <Divider my="sm" />
            <Text>
              {data?.address?.address_line_1}, {data?.address?.address_line_2}
            </Text>
            <Text>{data?.address?.street}</Text>
            <Text>
              {data?.address?.city}, {data?.address?.state} -
              {data?.address?.postal_code}
            </Text>
            <Text>{data?.address?.country}</Text>
          </Box>

          <Box>
            <Title order={3}>Employment Details</Title>
            <Divider my="sm" />
            <Text>
              <strong>Employee ID:</strong> {data?.employee?.employee_id}
            </Text>
            <Text>
              <strong>Department:</strong> {data?.employee?.department}
            </Text>
            <Text>
              <strong>Designation:</strong> {data?.employee?.designation || "—"}
            </Text>
            <Text>
              <strong>Status:</strong> {data?.employee?.status}
            </Text>
          </Box>
        </Stack>
      ) : (
        <Loader />
      )}
    </Paper>
  );
}
