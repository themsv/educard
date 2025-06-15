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

import { useGetAllTeachers } from "api/teacher";
import { useGetMasterClasses } from "api/useGetMasterClasses";
import { useGetMasterSubjects } from "api/useGetMasterSubjects";
import { useGetAllClass } from "api/school-class";
import { ClassPayload } from "types/class";

type CreateOrUpdateClassProps = Readonly<{
  initialValues: ClassPayload;
  onSubmit: (values: ClassPayload) => void;
  isSubmitting: boolean;
  submitButtonLabel: string;
  isEdit?: boolean;
}>;

function CreateOrUpdateClass({
  initialValues,
  onSubmit,
  isSubmitting,
  submitButtonLabel,
  isEdit = false,
}: CreateOrUpdateClassProps) {
  const { data: teachers } = useGetAllTeachers();
  const { data: classes } = useGetMasterClasses();
  const { data: subjects } = useGetMasterSubjects();
  const { data: existingClasses } = useGetAllClass();

  const form = useForm<ClassPayload>({
    validate: yupResolver(
      Yup.object().shape({
        class_id: Yup.string()
          .required("Class is required")
          .test(
            "class-exists",
            "Class with sections is already created",
            function (value) {
              if (!value || isEdit) return true;
              return !existingClasses?.some((c) => c.class_id === +value);
            },
          ),
        class_teacher_id: Yup.string().required(),
        info: Yup.string(),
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
      }),
    ),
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
      teachers?.map(({ uuid, user, employee }) => ({
        value: uuid,
        label:
          user.first_name +
          " " +
          user.last_name +
          `(${employee.designation} — ${employee.specialization})`,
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

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const subjectOptions = useMemo(
    () =>
      subjects?.map((s) => ({
        value: s.id.toString(),
        label: s.name,
      })) ?? [],
    [subjects],
  );
  return (
    <form autoComplete="off" onSubmit={form.onSubmit(handleSubmit)}>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
        <Select
          label="Class"
          data={classOptions}
          required
          searchable
          {...form.getInputProps("class_id")}
          readOnly={isEdit}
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
                <IconTrash />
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
              {...form.getInputProps(`sections.${index}.info`)}
            />
          </Box>
        ))}
      </Stack>
      <Group mt="xl">
        <Button
          leftSection={<IconPlus />}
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
