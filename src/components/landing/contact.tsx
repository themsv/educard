import {
  Container,
  Image,
  Title,
  Text,
  SimpleGrid,
  Group,
  ThemeIcon,
  rem,
  Stack,
} from "@mantine/core";
import { IconAt, IconMapPin, IconPhone } from "@tabler/icons-react";
import call from "../../assets/contact.svg";

const contactInfo = [
  {
    title: "Email",
    description: "support@edumanage.com",
    icon: IconAt,
  },
  {
    title: "Phone",
    description: "+1 (555) 123-4567",
    icon: IconPhone,
  },
  {
    title: "Address",
    description: "123 Education Lane, Suite 400, San Francisco, CA 94107",
    icon: IconMapPin,
  },
];

export function ContactSection() {
  const contactItems = contactInfo.map((item) => (
    <Group key={item.title}>
      <ThemeIcon size={40} radius="md" variant="light">
        <item.icon style={{ width: rem(20), height: rem(20) }} stroke={1.5} />
      </ThemeIcon>
      <div>
        <Text size="xs" tt="uppercase" fw={700} c="dimmed">
          {item.title}
        </Text>
        <Text size="lg" fw={500}>
          {item.description}
        </Text>
      </div>
    </Group>
  ));

  return (
    <Container size="lg" id="contact">
      <SimpleGrid cols={{ base: 1, sm: 2 }}>
        <Image src={call} h={240} fit="contain" />
        <Stack justify="center">
          <Title order={2} ta="center">
            Get in Touch
          </Title>

          <Text c="dimmed" ta="center">
            Have questions about our platform? Contact us and we'll get back to
            you as soon as possible.
          </Text>

          <Stack>
            <Text fz="lg" fw={700}>
              Contact Information
            </Text>

            <Text c="dimmed">
              Feel free to reach out to us through any of these channels. Our
              support team is available Monday through Friday, 9am to 5pm PST.
            </Text>

            {contactItems}
          </Stack>
        </Stack>
      </SimpleGrid>
    </Container>
  );
}
