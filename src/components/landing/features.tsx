import {
  SimpleGrid,
  Card,
  Container,
  Title,
  Text,
  ThemeIcon,
  rem,
  useMantineTheme,
} from "@mantine/core";
import {
  IconSchool,
  IconUsers,
  IconBook,
  IconChalkboard,
  IconCalendarStats,
  IconShieldLock,
} from "@tabler/icons-react";

const features = [
  {
    icon: IconSchool,
    title: "Multi-School Management",
    description:
      "Register and manage multiple schools under a single platform with separate administration for each institution.",
  },
  {
    icon: IconUsers,
    title: "User Role Management",
    description:
      "Define roles for administrators, teachers, and staff with customizable permissions using CASL.",
  },
  {
    icon: IconBook,
    title: "Subject Management",
    description:
      "Create and organize subjects, assign teachers, and manage curriculum content efficiently.",
  },
  {
    icon: IconChalkboard,
    title: "Class Management",
    description:
      "Organize classes, assign class teachers, and manage student enrollment with ease.",
  },
  {
    icon: IconCalendarStats,
    title: "Exam Management",
    description:
      "Schedule exams, record grades, and generate comprehensive performance reports.",
  },
  {
    icon: IconShieldLock,
    title: "Secure Access Control",
    description:
      "Role-based access ensures teachers can only manage their assigned classes and subjects.",
  },
];

export function FeaturesSection() {
  const theme = useMantineTheme();

  const items = features.map((feature) => (
    <Card key={feature.title} shadow="md" radius="md" padding="xl" withBorder>
      <ThemeIcon
        size={rem(50)}
        radius={rem(50)}
        color={theme.primaryColor}
        variant="light"
      >
        <feature.icon
          style={{ width: rem(26), height: rem(26) }}
          stroke={1.5}
        />
      </ThemeIcon>
      <Text fz="lg" fw={500} mt="md">
        {feature.title}
      </Text>
      <Text fz="sm" c="dimmed" mt="sm">
        {feature.description}
      </Text>
    </Card>
  ));

  return (
    <Container size="lg" id="features">
      <Title order={2} ta="center">
        Comprehensive School Management Features
      </Title>

      <Text c="dimmed" ta="center">
        Our platform provides all the tools you need to efficiently manage your
        educational institution, from student enrollment to exam scheduling and
        everything in between.
      </Text>

      <SimpleGrid cols={{ base: 1, xs: 2, md: 3 }} spacing="xl" mt="sm">
        {items}
      </SimpleGrid>
    </Container>
  );
}
