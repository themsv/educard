import {
  Container,
  Title,
  Text,
  Timeline,
  rem,
  ThemeIcon,
  Card,
  useMantineTheme,
} from "@mantine/core";
import {
  IconUserPlus,
  IconSettings,
  IconUsers,
  IconBook,
  IconChalkboard,
} from "@tabler/icons-react";

const steps = [
  {
    title: "Register your school",
    description:
      "Create an account for your school and set up your administrator profile.",
    icon: IconUserPlus,
  },
  {
    title: "Configure school settings",
    description:
      "Set up basic information, academic years, terms, and school-specific configurations.",
    icon: IconSettings,
  },
  {
    title: "Add teachers and staff",
    description:
      "Create accounts for your teaching and non-teaching staff with appropriate roles.",
    icon: IconUsers,
  },
  {
    title: "Set up classes and subjects",
    description: "Create class structures and add subjects to your curriculum.",
    icon: IconChalkboard,
  },
  {
    title: "Enroll students",
    description:
      "Add students to your system and assign them to appropriate classes.",
    icon: IconBook,
  },
];

export function HowItWorksSection() {
  const theme = useMantineTheme();

  return (
    <Container size="lg" id="how-it-works">
      <Title order={2} ta="center">
        How It Works
      </Title>

      <Text c="dimmed" ta="center">
        Getting started with our platform is simple. Follow these steps to set
        up your school management system.
      </Text>

      <Card withBorder radius="md" padding="xl" mt="sm">
        <Timeline active={-1} bulletSize={32}>
          {steps.map((step) => (
            <Timeline.Item
              key={step.title}
              bullet={
                <ThemeIcon
                  size={rem(48)}
                  radius={rem(50)}
                  color={theme.primaryColor}
                >
                  <step.icon />
                </ThemeIcon>
              }
              title={<Text fw={500}>{step.title}</Text>}
            >
              <Text c="dimmed" size="sm">
                {step.description}
              </Text>
            </Timeline.Item>
          ))}
        </Timeline>
      </Card>
    </Container>
  );
}
