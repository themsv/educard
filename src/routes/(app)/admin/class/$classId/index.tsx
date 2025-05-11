import { createFileRoute, useParams } from "@tanstack/react-router";
import {
  Box,
  Title,
  Text,
  Paper,
  Divider,
  Stack,
  Table,
  Badge,
  Loader,
} from "@mantine/core";

import { useGetClass } from "api/school-class";

export const Route = createFileRoute("/(app)/admin/class/$classId/")({
  component: ViewClass,
});

function ViewClass() {
  const { classId = "" } = useParams({ strict: false });

  const { data, isPending } = useGetClass(classId);
  return (
    <Paper p="xl" shadow="md" radius="md" withBorder>
      {!isPending && data ? (
        <Stack>
          {/* Class Info */}
          <Box>
            <Title order={3}>Class Details</Title>
            <Divider my="sm" />
            <Text>
              <strong>Class Name:</strong> {data?.class_name}
            </Text>
            <Text>
              <strong>Class ID:</strong> {data?.class_id}
            </Text>
            <Text>
              <strong>Status:</strong> <Badge>{data?.status}</Badge>
            </Text>
            <Text>
              <strong>Total Students:</strong> {data?.total_student_count}
            </Text>
            <Text>
              <strong>Info:</strong> {data?.info}
            </Text>
          </Box>

          {/* Class Teacher Info */}
          <Box>
            <Title order={3}>Class Teacher</Title>
            <Divider my="sm" />
            <Text>
              <strong>Teacher Name:</strong> {data?.class_teacher_name}
            </Text>
            <Text>
              <strong>Teacher ID:</strong> {data?.class_teacher_id}
            </Text>
          </Box>

          {/* Sections Table */}
          <Box>
            <Title order={3}>Sections</Title>
            <Divider my="sm" />
            <Table highlightOnHover>
              <thead>
                <tr>
                  <th>Section Name</th>
                  <th>Students</th>
                  <th>Teacher</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {data?.sections.map((section) => (
                  <tr key={section.uuid}>
                    <td>{section.section_name}</td>
                    <td>{section.student_count}</td>
                    <td>{section.section_teacher_name ?? "—"}</td>
                    <td>
                      <Badge variant="light">{section.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Box>
        </Stack>
      ) : (
        <Loader />
      )}
    </Paper>
  );
}
