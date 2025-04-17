import { useState } from "react";
import { Alert, Button, Stack, TextInput } from "@mantine/core";
import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "@mantine/form";
import { IconAlertCircle, IconAt } from "@tabler/icons-react";

export const Route = createFileRoute("/(auth)/_authLayout/reset")({
  component: ResetPassword,
});

const initialValues = {
  username: "business.idcard1@gmail.com",
};
function ResetPassword() {
  const [submittedValues, setSubmittedValues] =
    useState<typeof form.values>(initialValues);
  const form = useForm({
    mode: "uncontrolled",
    validateInputOnBlur: true,
    initialValues,
  });
  const handleReset = () => {};
  return (
    <Stack gap="md">
      <Alert
        icon={<IconAlertCircle size={32} />}
        title="Forgot your password?"
        radius="md"
      >
        Enter your email address and we'll send you a link to reset your
        password.
      </Alert>
      <form onSubmit={form.onSubmit(setSubmittedValues)}>
        <Stack>
          <TextInput
            {...form.getInputProps("username")}
            key={form.key("username")}
            label="User Name"
            placeholder="Username"
            required
            leftSection={<IconAt size={16} />}
            error={form.errors.username}
            radius="md"
          />
          <Button
            type="submit"
            variant="gradient"
            onClick={handleReset}
            loading
            // loading={isPending}
          >
            Reset
          </Button>
        </Stack>
      </form>
    </Stack>
  );
}
