import { Alert, Button, NumberInput, Stack, TextInput } from "@mantine/core";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "@mantine/form";

import {
  IconAlertCircle,
  IconAt,
  IconPhone,
  IconRestore,
} from "@tabler/icons-react";
import useResetPassword from "api/useResetPassword";

export const Route = createFileRoute("/(auth)/_authLayout/reset")({
  component: ResetPassword,
});

const initialValues = {
  email: "",
  phone: "",
};
function ResetPassword() {
  const navigate = useNavigate();
  const form = useForm({
    mode: "uncontrolled",
    validateInputOnBlur: true,
    initialValues,
  });

  const { mutateAsync, isPending } = useResetPassword();
  const handleReset = (values: typeof form.values) => {
    mutateAsync(values, {
      onSuccess() {
        navigate({
          to: "/set-password",
          search: { email: values.email, phone: "+91" + values.phone },
        });
      },
    });
  };
  return (
    <Stack gap="md">
      <Alert icon={<IconAlertCircle />} title="Forgot your password?">
        Enter your email address and we'll send you an OTP if you are a valid
        user!
      </Alert>
      <form onSubmit={form.onSubmit(handleReset)}>
        <Stack>
          <TextInput
            {...form.getInputProps("email")}
            label="Email"
            required
            leftSection={<IconAt size={18} />}
            error={form.errors.email}
            radius="md"
          />
          <NumberInput
            hideControls
            required
            label="Mobile Number"
            type="tel"
            maxLength={10}
            minLength={10}
            leftSection={<IconPhone />}
            placeholder="without extension"
            {...form.getInputProps("phone")}
          />
          <Button
            type="submit"
            variant="gradient"
            loading={isPending}
            leftSection={<IconRestore />}
          >
            Reset Password
          </Button>
        </Stack>
      </form>
    </Stack>
  );
}
