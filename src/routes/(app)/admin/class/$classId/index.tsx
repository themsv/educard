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
import { CustomAnchor } from "ui-core/custom-anchor";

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
            <Table highlightOnHover withColumnBorders>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Section Name</Table.Th>
                  <Table.Th>Students</Table.Th>
                  <Table.Th>Teacher</Table.Th>
                  <Table.Th>Status</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {data?.sections.map((section) => (
                  <Table.Tr key={section.uuid}>
                    <Table.Td>
                      <CustomAnchor
                        to="/admin/student"
                        search={{ classId, sectionId: section.uuid }}
                      >
                        {section.section_name}
                      </CustomAnchor>
                    </Table.Td>
                    <Table.Td>{section.student_count}</Table.Td>
                    <Table.Td>{section.section_teacher_name ?? "—"}</Table.Td>
                    <Table.Td>
                      <Badge variant="light">{section.status}</Badge>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Box>
        </Stack>
      ) : (
        <Loader />
      )}
    </Paper>
  );
}
