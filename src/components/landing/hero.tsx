import {
  Container,
  SimpleGrid,
  Stack,
  Group,
  Text,
  Title,
  ThemeIcon,
  rem,
  useMantineTheme,
  Image,
} from "@mantine/core";
import { IconSchool } from "@tabler/icons-react";
import study from "../../assets/study.svg";

export function HeroSection() {
  const theme = useMantineTheme();
  return (
    <Container size="lg">
      <SimpleGrid cols={{ base: 1, sm: 2 }}>
        <Stack justify="center">
          <Group>
            <ThemeIcon
              size={rem(96)}
              radius={rem(50)}
              color={theme.primaryColor}
              variant="light"
            >
              <IconSchool size={64} />
            </ThemeIcon>
            <Title>EduCard</Title>
          </Group>
          <Text c="armygreen" fw={600}>
            Comprehensive school management platform for educational
            institutions of all sizes.
          </Text>
          <Text>
            Streamline your school administration with our comprehensive
            education management system. Designed for multiple schools with
            powerful tools for administrators, teachers, and students.
          </Text>
        </Stack>
        <Image src={study} h={420} fit="contain" mt="xl" />
      </SimpleGrid>
    </Container>
  );
}
