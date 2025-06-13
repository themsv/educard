import { createFileRoute } from "@tanstack/react-router";
import { Stack, Divider } from "@mantine/core";
import {
  ContactSection,
  FaqSection,
  FeaturesSection,
  HeroSection,
  HowItWorksSection,
  PricingSection,
  TestimonialsSection,
} from "components/landing";

export const Route = createFileRoute("/(auth)/")({
  component: Home,
});

function Home() {
  return (
    <Stack gap="xl">
      <HeroSection />
      <Divider />
      <FeaturesSection />
      <Divider />

      <HowItWorksSection />
      <Divider />

      <PricingSection />
      <Divider />

      <TestimonialsSection />
      <Divider />
      <FaqSection />
      <Divider />

      <ContactSection />
    </Stack>
  );
}
