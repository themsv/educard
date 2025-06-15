import { useState, useEffect } from "react";
import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Button,
  Group,
  PasswordInput,
  SimpleGrid,
  TextInput,
  Stepper,
  Title,
  FileInput,
  Box,
  Paper,
  NumberInput,
  Select,
  LoadingOverlay,
} from "@mantine/core";
import { useForm, yupResolver } from "@mantine/form";
import { DateInput } from "@mantine/dates";
import { notifications } from "@mantine/notifications";
import {
  IconCheck,
  IconNumber91Small,
  IconAt,
  IconPhone,
  IconDeviceLandlinePhone,
  IconUsersGroup,
  IconUpload,
} from "@tabler/icons-react";
import dayjs from "dayjs";

import useRegister from "api/useRegister";
import {
  registerInitialValues,
  RegisterPayload,
  registerSchema,
  registerStepFields,
} from "types/register";
import { AddressEnum } from "types/user";
import { useGetLocationByPincode } from "api/useGetLocationByPincode";

export const Route = createLazyFileRoute("/(auth)/register")({
  component: Registration,
});

function Registration() {
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useRegister();

  const form = useForm<RegisterPayload>({
    validate: yupResolver(registerSchema),
    mode: "controlled",
    validateInputOnBlur: true,
    initialValues: registerInitialValues,
  });

  const { data: locationData, isLoading: pendingLocation } =
    useGetLocationByPincode(Number(form.values.postal_code));

  useEffect(() => {
    if (locationData) {
      const { City, State } = locationData;
      form.setFieldValue("city", City);
      form.setFieldValue("state", State);
    } else {
      form.setFieldValue("city", "");
      form.setFieldValue("state", "");
    }
  }, [locationData]);

  const validateStep = (fields: string[]) => {
    let isValid = true;
    for (const field of fields) {
      const result = form.validateField(field); // returns boolean
      if (result.hasError) {
        isValid = false; // if any field is invalid, step is not valid
      }
    }
    return isValid;
  };

  const nextStep = () => {
    const fieldsToValidate = registerStepFields[active];
    const isStepValid = validateStep(fieldsToValidate);
    if (isStepValid && active < registerStepFields.length - 1)
      setActive((cur) => cur + 1);
  };
  const prevStep = () => setActive((cur) => cur - 1);

  const handleRegister = () => {
    const { hasErrors } = form.validate();
    if (!hasErrors) {
      mutateAsync(form.getValues(), {
        onSuccess: () => {
          notifications.show({
            title: "Registered Success",
            message: "Our team will call you for further updates!",
            color: "green",
            icon: <IconCheck />,
          });
          navigate({ to: "/login" });
        },
      });
    }
  };

  return (
    <Box>
      <Title order={2} mb="md" ta="center">
        Register Your School
      </Title>

      <Paper radius="md" p="xl" withBorder shadow="md">
        <form autoComplete="off">
          <Stepper active={active} mb="xl">
            <Stepper.Step label="Admin Info">
              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
                <TextInput
                  required
                  label="First Name"
                  {...form.getInputProps("first_name")}
                />
                <TextInput
                  required
                  label="Last Name"
                  {...form.getInputProps("last_name")}
                />
                <TextInput
                  required
                  label="Email"
                  {...form.getInputProps("email")}
                  leftSection={<IconAt size={18} />}
                />
                <DateInput
                  required
                  label="Date of Birth"
                  {...form.getInputProps("date_of_birth")}
                  minDate="1950-01-01"
                  maxDate={dayjs().format("YYYY-MM-DD")}
                />
                <DateInput
                  required
                  label="Date Joined"
                  {...form.getInputProps("date_joined")}
                  maxDate={dayjs().format("YYYY-MM-DD")}
                  minDate="1950-01-01"
                />
                <NumberInput
                  hideControls
                  required
                  label="Mobile Number"
                  type="tel"
                  leftSection={<IconNumber91Small />}
                  placeholder="without extension"
                  {...form.getInputProps("mobile_no")}
                />
                <PasswordInput
                  required
                  label="Password"
                  {...form.getInputProps("password")}
                  minLength={8}
                />
                <PasswordInput
                  required
                  label="Confirm Password"
                  {...form.getInputProps("password2")}
                />
              </SimpleGrid>
            </Stepper.Step>

            <Stepper.Step label="School Info">
              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
                <TextInput
                  required
                  label="School Name"
                  {...form.getInputProps("name")}
                />
                <TextInput
                  required
                  label="Approximate Students"
                  {...form.getInputProps("approxmiate_students")}
                />
                <NumberInput
                  hideControls
                  required
                  label="School Mobile Number"
                  placeholder="without extension"
                  {...form.getInputProps("org_mobile_no")}
                  leftSection={<IconPhone size={18} />}
                  maxLength={10}
                  minLength={10}
                />
                <NumberInput
                  trimLeadingZeroesOnBlur={false}
                  hideControls
                  required
                  label="Ext. No."
                  {...form.getInputProps("ext_no")}
                />
                <NumberInput
                  hideControls
                  label="School Landline No"
                  {...form.getInputProps("land_line_number")}
                  leftSection={<IconDeviceLandlinePhone size={18} />}
                />
                <TextInput
                  required
                  label="School Email ID"
                  {...form.getInputProps("org_email_id")}
                  leftSection={<IconAt size={18} />}
                />
              </SimpleGrid>
            </Stepper.Step>
            <Stepper.Step label="Address">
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
                    {...form.getInputProps("postal_code")}
                  />
                  <TextInput
                    required
                    readOnly
                    label="Country"
                    {...form.getInputProps("country")}
                  />
                  <TextInput
                    required
                    label="State"
                    {...form.getInputProps("state")}
                    readOnly
                  />
                  <TextInput
                    required
                    label="City"
                    {...form.getInputProps("city")}
                    readOnly
                  />

                  <TextInput
                    required
                    label="Address Line 1"
                    {...form.getInputProps("address_line_1")}
                  />
                  <TextInput
                    label="Address Line 2"
                    {...form.getInputProps("address_line_2")}
                  />
                  <TextInput
                    required
                    label="Street"
                    {...form.getInputProps("street")}
                  />

                  <Select
                    label="Address Type"
                    placeholder="Select address type"
                    required
                    data={Object.keys(AddressEnum)}
                    defaultValue="CURRENT"
                    {...form.getInputProps("address.address_type")}
                  />
                </SimpleGrid>
              </Box>
            </Stepper.Step>
            <Stepper.Step label="Uploads">
              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" my="md">
                <FileInput
                  label="Admin Photo"
                  accept="image/*"
                  {...form.getInputProps("admin_image")}
                  leftSection={<IconUpload size={18} />}
                />

                <FileInput
                  label="Admin Signature"
                  accept="image/*"
                  {...form.getInputProps("admin_signature")}
                  leftSection={<IconUpload size={18} />}
                />

                <FileInput
                  label="Organization Images"
                  multiple
                  accept="image/*"
                  {...form.getInputProps("organization_images")}
                  leftSection={<IconUpload size={18} />}
                />
              </SimpleGrid>
            </Stepper.Step>
          </Stepper>

          <Group justify="space-between" mt="xl">
            <Button
              variant="default"
              onClick={prevStep}
              disabled={active === 0}
            >
              Back
            </Button>
            {active === registerStepFields.length - 1 ? (
              <Button
                onClick={handleRegister}
                loading={isPending}
                variant="gradient"
                leftSection={<IconUsersGroup />}
              >
                Register
              </Button>
            ) : (
              <Button onClick={nextStep}>Next</Button>
            )}
          </Group>
        </form>
      </Paper>
    </Box>
  );
}
