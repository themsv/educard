import { Container, Title, Accordion, Text, ThemeIcon } from "@mantine/core";
import { IconQuestionMark } from "@tabler/icons-react";

const faqData = [
  {
    question: "How many schools can I manage with one account?",
    answer:
      "Our platform allows you to manage multiple schools under a single account. The number of schools depends on your subscription plan. The Enterprise plan offers unlimited school management capabilities.",
  },
  {
    question: "Can I customize user roles and permissions?",
    answer:
      "Yes, our platform uses CASL for role-based access control, allowing you to define custom roles with specific permissions. This is particularly useful for creating specialized staff positions with tailored access levels.",
  },
  {
    question: "How does the class teacher assignment work?",
    answer:
      "Class teachers are assigned to specific classes and have enhanced permissions for managing students in their assigned classes. They can add students, track attendance, record grades, and generate reports specifically for their class.",
  },
  {
    question: "Is there a limit to the number of students I can add?",
    answer:
      "The student limit depends on your subscription plan. Our Starter plan supports up to 500 students, Professional up to 2,000, and Enterprise offers unlimited student capacity.",
  },
  {
    question: "Can I import existing student data?",
    answer:
      "Yes, our platform supports data import via CSV files. For Enterprise customers, we offer dedicated data migration assistance to help you transition from your existing systems.",
  },
  {
    question: "How secure is the platform?",
    answer:
      "Security is our top priority. We implement industry-standard encryption, regular security audits, role-based access control, and comply with educational data protection regulations to ensure your data remains secure.",
  },
];

export function FaqSection() {
  return (
    <Container size="lg" id="faqs">
      <Title ta="center">Frequently Asked Questions</Title>
      <Text c="dimmed" ta="center">
        Find answers to common questions about our school management platform.
      </Text>

      <Accordion variant="separated" radius="md">
        {faqData.map((item, index) => (
          <Accordion.Item key={item.question} value={`item-${index}`}>
            <Accordion.Control
              icon={
                <ThemeIcon radius="xl" variant="light">
                  <IconQuestionMark />
                </ThemeIcon>
              }
            >
              {item.question}
            </Accordion.Control>
            <Accordion.Panel>{item.answer}</Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </Container>
  );
}
