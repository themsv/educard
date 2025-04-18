import {
  Alert,
  Button,
  PasswordInput,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm, yupResolver } from "@mantine/form";
import * as yup from "yup";
import { z } from "zod";
import {
  IconAt,
  IconCheck,
  IconCloudLockOpen,
  IconLock,
  IconPasswordUser,
} from "@tabler/icons-react";
import useSetPassword from "api/useSetPassword";

export const Route = createFileRoute("/(auth)/_authLayout/set-password")({
  component: SetPassword,
  validateSearch: z.object({
    username: z.string().email(),
  }),
});

const schema = yup.object().shape({
  username: yup.string().label("User Name").required().email(),
  new_password: yup.string().label("Password").required(),
  otp: yup.string().required().length(6),
});

// ✅ Types inferred from schema
type SetNewPassword = yup.InferType<typeof schema>;

function SetPassword() {
  const { mutateAsync, isPending } = useSetPassword();
  const { username } = Route.useSearch();
  const navigate = useNavigate();

  const form = useForm<SetNewPassword>({
    mode: "uncontrolled",
    validateInputOnBlur: true,
    initialValues: {
      username: username,
      new_password: "",
      otp: "",
    },
    validate: yupResolver(schema),
  });

  const handleSetPassword = (values: SetNewPassword) => {
    mutateAsync(values, {
      onSuccess() {
        navigate({ to: "/login" });
      },
    });
  };

  return (
    <Stack gap="md">
      <Alert
        icon={<IconCheck />}
        title="Reset link sent!"
        color="green"
        radius="md"
      >
        <Text size="sm">
          We've sent an OTP to <strong>{username}</strong>. Please check your
          inbox. If you don't see the email, please check your spam folder.
        </Text>
      </Alert>
      <form onSubmit={form.onSubmit(handleSetPassword)}>
        <Stack align="stretch" justify="center">
          <TextInput
            {...form.getInputProps("username")}
            key={form.key("username")}
            label="User Name"
            required
            leftSection={<IconAt size={18} />}
            radius="md"
            readOnly
          />
          <TextInput
            {...form.getInputProps("otp")}
            key={form.key("otp")}
            label="OTP"
            required
            leftSection={<IconCloudLockOpen />}
            radius="md"
          />

          <PasswordInput
            {...form.getInputProps("new_password")}
            key={form.key("new_password")}
            label="New Password"
            required
            leftSection={<IconLock size={18} />}
            radius="md"
          />
          <Button
            type="submit"
            variant="gradient"
            loading={isPending}
            leftSection={<IconPasswordUser />}
          >
            Submit
          </Button>
        </Stack>
      </form>
    </Stack>
  );
}
