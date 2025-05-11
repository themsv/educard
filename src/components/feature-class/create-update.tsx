import { useMemo } from "react";
import {
  ActionIcon,
  Box,
  Button,
  Center,
  Divider,
  Group,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";
import { useForm, yupResolver } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { IconAlertCircle, IconPlus, IconTrash } from "@tabler/icons-react";
import * as Yup from "yup";

import useGetAllTeachers from "api/useGetAllTeachers";
import { useGetMasterClasses } from "api/useGetMasterClasses";
import { ClassPayload } from "types/class";

const schema = Yup.object().shape({
  class_id: Yup.number()
    .required("Class ID is required")
    .positive("Class ID must be positive"),
  info: Yup.string()
    .required("Class information is required")
    .min(6, "Information must be at least 6 characters"),
  class_teacher_id: Yup.string().required(),
  sections: Yup.array()
    .of(
      Yup.object().shape({
        section_name: Yup.string()
          .required("Section name is required")
          .min(2, "Section name must be at least 2 characters"),
        info: Yup.string(),
        section_teacher_id: Yup.string().required(),
      }),
    )
    .min(1, "At least one section is required"),
});

type CreateOrUpdateClassProps = Readonly<{
  initialValues: ClassPayload;
  onSubmit: (values: ClassPayload) => void;
  isSubmitting: boolean;
  submitButtonLabel: string;
}>;

function CreateOrUpdateClass({
  initialValues,
  onSubmit,
  isSubmitting,
  submitButtonLabel,
}: CreateOrUpdateClassProps) {
  const { data: teachers } = useGetAllTeachers();
  const { data: classes } = useGetMasterClasses();

  const form = useForm<ClassPayload>({
    validate: yupResolver(schema),
    mode: "uncontrolled",
    validateInputOnBlur: true,
    initialValues,
  });

  const handleSubmit = (values: ClassPayload) => {
    // Convert class_id from string to number
    const payload = {
      ...values,
      class_id: Number(values.class_id),
    };
    onSubmit(payload);
  };

  // Add a new section
  const addNewSection = () => {
    const sections = form.values.sections || [];
    const sectionLetters = ["A", "B", "C", "D", "E", "F", "G", "H"];

    // Find the next available section letter
    let nextSectionLetter = "A";
    for (const letter of sectionLetters) {
      if (!sections.some((s) => s.section_name === `Section ${letter}`)) {
        nextSectionLetter = letter;
        break;
      }
    }

    form.insertListItem("sections", {
      section_name: `Section ${nextSectionLetter}`,
      info: "",
    });
  };

  // Remove a section
  const removeSection = (index: number) => {
    if (form.values.sections.length > 1) {
      form.removeListItem("sections", index);
    } else {
      notifications.show({
        title: "Cannot Remove Section",
        message: "At least one section is required",
        color: "yellow",
        icon: <IconAlertCircle size="1.1rem" />,
      });
    }
  };

  const teacherOptions = useMemo(
    () =>
      teachers?.map(({ uuid, user }) => ({
        value: uuid,
        label: user.first_name + " " + user.last_name,
      })) ?? [],
    [teachers],
  );

  const classOptions = useMemo(
    () =>
      classes?.map((c) => ({
        value: c.id.toString(),
        label: c.class_name,
      })) ?? [],
    [classes],
  );
  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
        <Select
          label="Class ID"
          data={classOptions}
          required
          value={initialValues.class_id.toString()}
          {...form.getInputProps("class_id")}
        />
        <Select
          label="Class Teacher"
          data={teacherOptions}
          required
          searchable
          {...form.getInputProps("class_teacher_id")}
        />
      </SimpleGrid>

      <Textarea
        label="Class Information"
        required
        minRows={2}
        {...form.getInputProps("info")}
      />

      <Divider label="Sections" />

      <Stack>
        {form.values.sections.map((_, index) => (
          <Box key={index}>
            <Group mb="xs">
              <Text fw={500}>Section {index + 1}</Text>
              <ActionIcon
                color="red"
                onClick={() => removeSection(index)}
                variant="subtle"
                disabled={form.values.sections.length <= 1}
              >
                <IconTrash size="1rem" />
              </ActionIcon>
            </Group>

            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
              <TextInput
                label="Section Name"
                required
                {...form.getInputProps(`sections.${index}.section_name`)}
              />
              <Select
                label="Section Teacher"
                data={teacherOptions}
                searchable
                required
                {...form.getInputProps(`sections.${index}.section_teacher_id`)}
              />
            </SimpleGrid>

            <Textarea
              label="Section Information"
              minRows={2}
              required
              {...form.getInputProps(`sections.${index}.info`)}
            />
          </Box>
        ))}
      </Stack>

      <Group mt="xl">
        <Button
          leftSection={<IconPlus size="1rem" />}
          onClick={addNewSection}
          variant="light"
        >
          Add Section
        </Button>
      </Group>

      <Center>
        <Group mt="md">
          <Button variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" loading={isSubmitting} variant="gradient">
            {submitButtonLabel}
          </Button>
        </Group>
      </Center>
    </form>
  );
}

export default CreateOrUpdateClass;
