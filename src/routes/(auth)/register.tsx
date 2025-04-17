import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Button,
  Group,
  PasswordInput,
  SimpleGrid,
  TextInput,
  Stepper,
  Title,
  FileInput,
  Grid,
  Box,
  Paper,
  NumberInput,
  Divider,
  Center,
} from "@mantine/core";
import { useForm, yupResolver } from "@mantine/form";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import dayjs from "dayjs";
import * as yup from "yup";

export const Route = createFileRoute("/(auth)/register")({
  component: Registration,
});

const schema = yup.object().shape({
  role: yup.string().oneOf(["Admin"]).required(),
  first_name: yup.string().min(3).required(),
  last_name: yup.string().min(3).required(),
  email: yup.string().email().required(),
  date_of_birth: yup.string().required(),
  date_joined: yup.string().required(),
  mobile_no: yup.string().length(10).required(),

  password: yup.string().min(6).required(),
  password2: yup
    .string()
    .required()
    .oneOf([yup.ref("password")], "Passwords don't match"),

  address_line1: yup.string().min(3).required(),
  address_line2: yup.string().min(3).required(),
  street: yup.string().min(3).required(),
  city: yup.string().min(3).required(),
  state: yup.string().min(3).required(),
  country: yup.string().min(3).required(),
  postal_code: yup.string().min(3).required(),

  name: yup.string().min(3).required(),
  ext_no: yup.string().min(3).required(),
  org_mobile_no: yup.string().min(3).required(),
  org_email_id: yup.string().email().required(),
  land_line_number: yup.string().optional(),

  admin_image: yup.mixed().optional(),
  admin_signature: yup.mixed().optional(),
  organization_images: yup.mixed().optional(),
});

// ✅ Types inferred from schema
type FormValues = yup.InferType<typeof schema>;

const stepFields: string[][] = [
  [
    "first_name",
    "last_name",
    "email",
    "date_of_birth",
    "date_joined",
    "mobile_no",
    "password",
    "password2",
  ],
  [
    "address_line1",
    "address_line2",
    "street",
    "city",
    "state",
    "country",
    "postal_code",
  ],
  ["name", "ext_no", "org_mobile_no", "org_email_id", "land_line_number"],
  ["admin_image", "admin_signature", "organization_images"],
];

function Registration() {
  const form = useForm<FormValues>({
    validate: yupResolver(schema),
    mode: "uncontrolled",
    validateInputOnBlur: true,
    initialValues: {
      role: "Admin",
      first_name: "",
      last_name: "",
      email: "",
      date_of_birth: dayjs().format("YYYY-MM-DD"),
      date_joined: dayjs().format("YYYY-MM-DD"),
      mobile_no: "",
      password: "",
      password2: "",
      address_line1: "",
      address_line2: "",
      street: "",
      city: "",
      state: "",
      country: "INDIA",
      postal_code: "",
      name: "",
      ext_no: "+91",
      org_mobile_no: "",
      org_email_id: "",
      land_line_number: "",
      admin_image: undefined,
      admin_signature: undefined,
      organization_images: undefined,
    },
  });

  const { mutate, isLoading } = useMutation({
    mutationFn: async (data: FormValues) => {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value instanceof File || typeof value === "string") {
          formData.append(key, value);
        } else if (Array.isArray(value)) {
          value.forEach((file, index) =>
            formData.append(`${key}[${index}]`, file),
          );
        }
      });

      // ⛔ Replace with your actual endpoint
      const res = await fetch("/api/register-school", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to register");
      return res.json();
    },
    onSuccess: (data) => {
      // TODO: navigate or show success
      console.log("Registration successful:", data);
    },
    onError: (err) => {
      console.error(err);
    },
  });

  return (
    <Box>
      <Title order={2} mb="md" ta="center">
        Register Your School
      </Title>

      <Paper radius="md" p="xl" withBorder shadow="md">
        <form onSubmit={form.onSubmit((values) => mutate(values))}>
          {/* Step 1: Admin Info */}
          <Divider label="Admin Info" />
          <SimpleGrid cols={2} spacing="md" my="md">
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
            />
            <TextInput
              required
              label="Date of Birth"
              type="date"
              {...form.getInputProps("date_of_birth")}
            />
            <TextInput
              required
              label="Date Joined"
              type="date"
              {...form.getInputProps("date_joined")}
            />
            <TextInput
              required
              label="Mobile No"
              type="tel"
              {...form.getInputProps("mobile_no")}
            />
            <PasswordInput
              required
              label="Password"
              {...form.getInputProps("password")}
            />
            <PasswordInput
              required
              label="Confirm Password"
              {...form.getInputProps("password2")}
            />
          </SimpleGrid>

          {/* Step 2: Address */}

          <Divider label="Address" />
          <SimpleGrid cols={2} spacing="md" my="md">
            <TextInput
              required
              label="Address Line 1"
              {...form.getInputProps("address_line1")}
            />
            <TextInput
              required
              label="Address Line 2"
              {...form.getInputProps("address_line2")}
            />
            <TextInput
              required
              label="Street"
              {...form.getInputProps("street")}
            />
            <TextInput required label="City" {...form.getInputProps("city")} />
            <TextInput
              required
              label="State"
              {...form.getInputProps("state")}
            />
            <TextInput
              required
              label="Country"
              {...form.getInputProps("country")}
              key={form.key("country")}
            />
            <NumberInput
              hideControls
              required
              label="Postal Code"
              {...form.getInputProps("postal_code")}
            />
          </SimpleGrid>

          {/* Step 3: Organization */}
          <Divider label="Organization Info" />
          <SimpleGrid cols={2} spacing="md" my="md">
            <TextInput
              required
              label="School Name"
              {...form.getInputProps("name")}
            />
            <NumberInput
              hideControls
              required
              label="Ext. No."
              {...form.getInputProps("ext_no")}
            />
            <NumberInput
              hideControls
              required
              label="Org Mobile No"
              {...form.getInputProps("org_mobile_no")}
            />
            <TextInput
              required
              label="Org Email ID"
              {...form.getInputProps("org_email_id")}
            />
            <NumberInput
              hideControls
              required
              label="Landline No"
              {...form.getInputProps("land_line_number")}
            />
          </SimpleGrid>

          {/* Step 4: Uploads */}
          <Divider label="Uploads" />
          <Grid gutter="md" my="md">
            <Grid.Col span={6}>
              <FileInput
                label="Admin Photo"
                accept="image/*"
                {...form.getInputProps("admin_image")}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <FileInput
                label="Admin Signature"
                accept="image/*"
                {...form.getInputProps("admin_signature")}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <FileInput
                label="Organization Images"
                multiple
                accept="image/*"
                {...form.getInputProps("organization_images")}
              />
            </Grid.Col>
          </Grid>
          <Center>
            <Group>
              <Button variant="outline"> Reset</Button>
              <Button type="submit" variant="gradient">
                Register
              </Button>
            </Group>
          </Center>
        </form>
      </Paper>
    </Box>
  );
}
