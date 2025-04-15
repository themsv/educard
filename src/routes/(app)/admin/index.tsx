import { Card, Text, Title, SimpleGrid, useMantineTheme } from "@mantine/core";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  IconUsers,
  IconSchool,
  IconClipboardList,
  IconUserCircle,
} from "@tabler/icons-react";

export const Route = createFileRoute("/(app)/admin/")({
  component: AdminConsole,
});

const links = [
  {
    path: "class",
    title: "Classes",
    description: "Manage class schedules, subjects, and student assignments",
    icon: IconSchool,
  },
  {
    path: "exam",
    title: "Exams",
    description: "Create and manage exams, results, and grading",
    icon: IconClipboardList,
  },
  {
    path: "student",
    title: "Students",
    description: "View and manage student profiles and records",
    icon: IconUsers,
  },
  {
    path: "teacher",
    title: "Teachers",
    description: "Manage teacher profiles and assignments",
    icon: IconUserCircle,
  },
];

function AdminConsole() {
  const theme = useMantineTheme();

  return (
    <>
      <Text style={{ textAlign: "center" }}>Select a section to manage</Text>

      <SimpleGrid spacing="lg" cols={{ base: 1, sm: 2, lg: 4 }}>
        {links.map((item) => (
          <Link
            to={item.path}
            key={item.path}
            style={{ textDecoration: "none" }}
          >
            <Card
              withBorder
              padding="lg"
              radius="md"
              shadow="sm"
              bg={theme.primaryColor}
              style={{
                height: "136px",
                alignItems: "center",
                color: "white",
              }}
            >
              <item.icon size={32} stroke={1.5} />
              <Title order={4}>{item.title}</Title>
              <Text size="sm">{item.description}</Text>
            </Card>
          </Link>
        ))}
      </SimpleGrid>
    </>
  );
}
