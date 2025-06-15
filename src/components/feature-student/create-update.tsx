import { useEffect, useMemo } from "react";
import {
  Box,
  Button,
  Center,
  Divider,
  Group,
  LoadingOverlay,
  NumberInput,
  Select,
  SimpleGrid,
  Stack,
  Textarea,
  TextInput,
} from "@mantine/core";
import { DateInput } from "@mantine/dates";
import { useForm, yupResolver } from "@mantine/form";
import * as Yup from "yup";
import dayjs from "dayjs";

import { addressSchema } from "utils/address-schema";
import { useGetAllClass } from "api/school-class";
import { useGetLocationByPincode } from "api/useGetLocationByPincode";
import { StudentPayload } from "types/student";
import { ClassInfo } from "types/class";
import { UserRolesEnum } from "types/login";
import { AddressEnum } from "types/user";
import { IconNumber91Small } from "@tabler/icons-react";

const bloodGroupOptions = [
  { value: "A+", label: "A+" },
  { value: "A-", label: "A-" },
  { value: "B+", label: "B+" },
  { value: "B-", label: "B-" },
  { value: "AB+", label: "AB+" },
  { value: "AB-", label: "AB-" },
  { value: "O+", label: "O+" },
  { value: "O-", label: "O-" },
];

const studentSchema = Yup.object({
  user: Yup.object({
    first_name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    mobile_no: Yup.string().required("Mobile number is required"),
    date_joined: Yup.string().required("Date joined is required"),
    date_of_birth: Yup.string().required("Date of birth is required"),
    role: Yup.string()
      .oneOf([UserRolesEnum.Student])
      .required("Role is required"),
  }),

  address: Yup.object(addressSchema),

  blood_group: Yup.string()
    .oneOf(bloodGroupOptions.map((_) => _.value))
    .required("Blood group is required"),

  roll_number: Yup.number()
    .required("Roll number is required")
    .positive("Roll number must be positive"),
  admission_number: Yup.string()
    .required("Admission number is required")
    .matches(/^\d+$/, "Admission number must be numeric"),
  admission_date: Yup.string()
    .required("Admission date is required")
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  previous_school: Yup.string().nullable(),
  description: Yup.string().nullable(),
});

const schema = Yup.object().shape({
  class_id: Yup.string().required("Class is required"),
  section_id: Yup.string().required("Section is required"),
  student_info: studentSchema,
});

type CreateOrUpdateStudentProps = Readonly<{
  initialValues: StudentPayload;
  onSubmit: (values: StudentPayload) => void;
  isSubmitting: boolean;
  submitButtonLabel: string;
  isEdit?: boolean;
}>;

function CreateOrUpdateStudent({
  initialValues,
  onSubmit,
  isSubmitting,
  submitButtonLabel,
}: CreateOrUpdateStudentProps) {
  const form = useForm<StudentPayload>({
    validate: yupResolver(schema),
    mode: "controlled",
    validateInputOnBlur: true,
    initialValues,
  });

  const { data: classes } = useGetAllClass();

  const classOptions = useMemo(
    () =>
      classes?.map((c: ClassInfo) => ({
        value: c.uuid,
        label: c.class_name,
      })) ?? [],
    [classes],
  );

  const sectionOptions = useMemo(() => {
    const selectedClass = classes?.find(
      (c) => c.uuid === form.getValues().class_id,
    );
    return (
      selectedClass?.sections.map((s) => ({
        value: s.uuid,
        label: s.section_name,
      })) ?? []
    );
  }, [classes, form]);

  const { data: locationData, isLoading: pendingLocation } =
    useGetLocationByPincode(
      Number(form.values.student_info.address.postal_code),
    );

  useEffect(() => {
    if (locationData) {
      const { City, State } = locationData;
      form.setFieldValue("student_info.address.city", City);
      form.setFieldValue("student_info.address.state", State);
    } else {
      form.setFieldValue("student_info.address.city", "");
      form.setFieldValue("student_info.address.state", "");
    }
  }, [locationData]);

  return (
    <form onSubmit={form.onSubmit(onSubmit)}>
      <Stack>
        <Divider my="sm" label="Personal Information" />
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
          <TextInput
            label="First Name"
            required
            {...form.getInputProps("student_info.user.first_name")}
          />
          <TextInput
            label="Last Name"
            required
            {...form.getInputProps("student_info.user.last_name")}
          />
          <TextInput
            label="Email"
            required
            type="email"
            {...form.getInputProps("student_info.user.email")}
          />
          <NumberInput
            hideControls
            required
            label="Mobile Number"
            type="tel"
            leftSection={<IconNumber91Small />}
            placeholder="without extension"
            {...form.getInputProps("student_info.user.mobile_no")}
            maxLength={10}
            minLength={10}
          />

          <DateInput
            label="Date of Birth"
            required
            {...form.getInputProps("student_info.user.date_of_birth")}
            maxDate={dayjs().format("YYYY-MM-DD")}
            minDate="1950-01-01"
          />
          <DateInput
            label="Date Joined"
            required
            {...form.getInputProps("student_info.user.date_joined")}
            maxDate={dayjs().format("YYYY-MM-DD")}
            minDate="1950-01-01"
          />
          <TextInput
            label="Role"
            required
            disabled
            {...form.getInputProps("student_info.user.role")}
          />
          <Select
            label="Blood Group"
            required
            data={bloodGroupOptions}
            {...form.getInputProps("student_info.blood_group")}
          />
          <TextInput
            label="Previous School"
            {...form.getInputProps("student_info.previous_school")}
          />
          <Textarea
            label="Description"
            {...form.getInputProps("student_info.description")}
          />
        </SimpleGrid>

        <Divider my="sm" label="Academic Information" />
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
          <Select
            label="Class"
            required
            data={classOptions}
            {...form.getInputProps("class_id")}
          />
          <Select
            label="Section"
            required
            data={sectionOptions}
            {...form.getInputProps("section_id")}
          />
          <TextInput
            label="Roll Number"
            required
            type="number"
            {...form.getInputProps("student_info.roll_number")}
          />
          <TextInput
            label="Admission Number"
            required
            {...form.getInputProps("student_info.admission_number")}
          />
          <DateInput
            label="Admission Date"
            required
            {...form.getInputProps("student_info.admission_date")}
            maxDate={dayjs().format("YYYY-MM-DD")}
            minDate="1950-01-01"
          />
        </SimpleGrid>

        <Divider my="sm" label="Address Information" />
        <Box pos="relative">
          <LoadingOverlay
            visible={pendingLocation}
            overlayProps={{ blur: 1 }}
          />
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
            <NumberInput
              hideControls
              required
              label="Postal Code"
              maxLength={6}
              minLength={6}
              {...form.getInputProps("student_info.address.postal_code")}
            />
            <TextInput
              required
              readOnly
              label="Country"
              {...form.getInputProps("student_info.address.country")}
            />
            <TextInput
              required
              label="State"
              {...form.getInputProps("student_info.address.state")}
              readOnly
            />
            <TextInput
              required
              label="City"
              {...form.getInputProps("student_info.address.city")}
              readOnly
            />

            <TextInput
              required
              label="Address Line 1"
              {...form.getInputProps("student_info.address.address_line_1")}
            />
            <TextInput
              label="Address Line 2"
              {...form.getInputProps("student_info.address.address_line_2")}
            />
            <TextInput
              required
              label="Street"
              {...form.getInputProps("student_info.address.street")}
            />

            <Select
              label="Address Type"
              placeholder="Select address type"
              required
              data={Object.keys(AddressEnum)}
              defaultValue="CURRENT"
              {...form.getInputProps("student_info.address.address_type")}
            />
          </SimpleGrid>
        </Box>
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
      </Stack>
    </form>
  );
}

export default CreateOrUpdateStudent;
