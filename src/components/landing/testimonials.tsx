import { useRef } from "react";
import {
  Container,
  Title,
  Text,
  Card,
  Avatar,
  Group,
  useMantineTheme,
} from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import { useMediaQuery } from "@mantine/hooks";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
  {
    name: "Robert Johnson",
    position: "Principal, Lincoln High School",
    content:
      "This platform has revolutionized how we manage our school. The administrative burden has been reduced significantly, allowing us to focus more on education quality.",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Sarah Williams",
    position: "Head Teacher, Oakridge Academy",
    content:
      "The class management features are intuitive and powerful. As a class teacher, I can easily track student progress and communicate with parents effectively.",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Michael Chen",
    position: "IT Administrator, Global Education Group",
    content:
      "Managing multiple schools on a single platform has never been easier. The role-based access control ensures data security while providing flexibility.",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Emily Rodriguez",
    position: "Vice Principal, Westside School",
    content:
      "The exam management system has streamlined our assessment process. Generating reports and analyzing performance data is now a breeze.",
    image: "/placeholder.svg?height=100&width=100",
  },
];

export function TestimonialsSection() {
  const autoplay = useRef(Autoplay({ delay: 3000 }));
  const theme = useMantineTheme();
  const isSmallScreen = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);

  const slides = testimonials.map((testimonial) => (
    <Carousel.Slide key={testimonial.name}>
      <Card withBorder shadow="md" radius="md" padding="xl">
        <Text fz="lg">"{testimonial.content}"</Text>

        <Group mt="xl">
          <Avatar
            src={testimonial.image}
            radius="xl"
            size={40}
            color="armygreen"
          />
          <div>
            <Text fw={500}>{testimonial.name}</Text>
            <Text fz="xs" c="dimmed">
              {testimonial.position}
            </Text>
          </div>
        </Group>
      </Card>
    </Carousel.Slide>
  ));

  return (
    <Container size="lg" id="testimonials">
      <Title order={2} ta="center">
        What Our Customers Say
      </Title>

      <Text c="dimmed" ta="center">
        Discover how our platform is helping educational institutions around the
        world improve their management processes.
      </Text>

      <Carousel
        mt="sm"
        emblaOptions={{ loop: true }}
        slideSize={{ base: "100%", sm: "50%", md: "33.333333%" }}
        slideGap={{ base: 0, sm: "lg" }}
        plugins={[autoplay.current]}
        onMouseEnter={autoplay.current.stop}
        onMouseLeave={autoplay.current.reset}
        type={isSmallScreen ? "container" : "media"}
      >
        {slides}
      </Carousel>
    </Container>
  );
}
