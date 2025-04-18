import {
  Container,
  Title,
  Text,
  Card,
  Group,
  Button,
  List,
  ThemeIcon,
  rem,
  SimpleGrid,
  Badge,
} from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";

const pricingData = [
  {
    title: "Starter",
    price: "$49",
    period: "per month",
    description: "Perfect for small schools just getting started",
    features: [
      "Up to 500 students",
      "Basic admin dashboard",
      "Class & subject management",
      "Student records",
      "Basic reporting",
    ],
    highlighted: false,
  },
  {
    title: "Professional",
    price: "$99",
    period: "per month",
    description: "Ideal for growing schools with additional needs",
    features: [
      "Up to 2,000 students",
      "Advanced admin dashboard",
      "Complete student management",
      "Exam scheduling & grading",
      "Advanced reporting & analytics",
      "Parent portal access",
      "Email notifications",
    ],
    highlighted: true,
  },
  {
    title: "Enterprise",
    price: "$249",
    period: "per month",
    description: "For large institutions and school networks",
    features: [
      "Unlimited students",
      "Multiple school management",
      "Custom role definitions",
      "API access",
      "Advanced security features",
      "Dedicated support",
      "Custom integrations",
      "Data migration assistance",
    ],
    highlighted: false,
  },
];

export function PricingSection() {
  const cards = pricingData.map((plan) => (
    <Card key={plan.title} shadow="md" radius="md" padding="xl" withBorder>
      {plan.highlighted && <Badge variant="filled">Most Popular</Badge>}

      <Title order={3}>{plan.title}</Title>

      <Group mt="md">
        <Text fz="xl" fw={700}>
          {plan.price}
        </Text>
        <Text fz="sm" c="dimmed">
          {plan.period}
        </Text>
      </Group>

      <Text fz="sm" c="dimmed" mt="sm">
        {plan.description}
      </Text>

      <List
        mt={30}
        spacing="sm"
        size="sm"
        icon={
          <ThemeIcon
            size={20}
            radius="xl"
            color="var(--mantine-primary-color-6)"
          >
            <IconCheck style={{ width: rem(12), height: rem(12) }} stroke={3} />
          </ThemeIcon>
        }
      >
        {plan.features.map((feature) => (
          <List.Item key={feature}>{feature}</List.Item>
        ))}
      </List>

      <Button
        fullWidth
        radius="md"
        mt="xl"
        variant={plan.highlighted ? "filled" : "light"}
      >
        Get started
      </Button>
    </Card>
  ));

  return (
    <Container size="lg" id="pricing">
      <Title order={2} ta="center">
        Pricing Plans
      </Title>

      <Text c="dimmed" ta="center">
        Choose the plan that fits your school's needs. All plans include core
        features with different capacity limits.
      </Text>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="xl" mt={50}>
        {cards}
      </SimpleGrid>
    </Container>
  );
}
