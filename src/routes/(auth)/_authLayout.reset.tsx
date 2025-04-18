import { Alert, Button, Stack, TextInput } from "@mantine/core";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "@mantine/form";

import { IconAlertCircle, IconAt, IconRestore } from "@tabler/icons-react";
import useResetPassword from "api/useResetPassword";

export const Route = createFileRoute("/(auth)/_authLayout/reset")({
  component: ResetPassword,
});

const initialValues = {
  username: "saivenkat@yopmail.com",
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
          to: "/",
          search: { username: values.username },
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
      <form onSubmit={form.onSubmit((values) => handleReset(values))}>
        <Stack>
          <TextInput
            {...form.getInputProps("username")}
            key={form.key("username")}
            label="User Name"
            placeholder="Username"
            required
            leftSection={<IconAt size={18} />}
            error={form.errors.username}
            radius="md"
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
