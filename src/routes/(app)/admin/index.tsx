import {
  Card,
  Text,
  SimpleGrid,
  useMantineTheme,
  rem,
  ThemeIcon,
} from "@mantine/core";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  IconUsers,
  IconSchool,
  IconClipboardList,
  IconUserScreen,
} from "@tabler/icons-react";

export const Route = createFileRoute("/(app)/admin/")({
  component: AdminConsole,
});

const links = [
  {
    path: "teacher",
    title: "Teachers",
    description: "Manage teacher, subjects, classes, students and exams",
    icon: IconUserScreen,
  },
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
];

function AdminConsole() {
  const theme = useMantineTheme();

  return (
    <>
      <Text style={{ textAlign: "center" }}>Select a section to manage</Text>

      <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="xl" mt="sm">
        {links.map((item) => (
          <Link
            to={item.path}
            key={item.path}
            style={{ textDecoration: "none" }}
          >
            <Card withBorder shadow="md" radius="md" padding="lg">
              <ThemeIcon
                size={rem(50)}
                radius={rem(50)}
                color={theme.primaryColor}
                variant="light"
              >
                <item.icon
                  style={{ width: rem(26), height: rem(26) }}
                  stroke={1.5}
                />
              </ThemeIcon>
              <Text fz="lg" fw={500} mt="md">
                {item.title}
              </Text>
              <Text fz="sm" c="dimmed" mt="sm">
                {item.description}
              </Text>
            </Card>
          </Link>
        ))}
      </SimpleGrid>
    </>
  );
}
