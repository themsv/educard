import { useCallback, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm, yupResolver } from "@mantine/form";
import { Button, PasswordInput, Stack, TextInput } from "@mantine/core";
import * as yup from "yup";
import { IconAt, IconLock, IconLogin } from "@tabler/icons-react";
import useAuth from "utils/useAuth";
export const Route = createFileRoute("/(auth)/_authLayout/login")({
  component: Login,
});

const schema = yup.object().shape({
  username: yup.string().label("User Name").required().email(),
  password: yup.string().label("Password").required(),
});

// ✅ Types inferred from schema
type FormValues = yup.InferType<typeof schema>;
const initialValues = {
  username: "business.idcard1@gmail.com",
  password: "Vas272152!",
};
function Login() {
  const [submittedValues, setSubmittedValues] =
    useState<typeof form.values>(initialValues);

  const { login, isPending } = useAuth();
  const navigate = useNavigate();

  const handleLogin = useCallback(() => {
    login(submittedValues, () => navigate({ to: "/admin" }));
  }, [submittedValues, login, navigate]);

  const form = useForm<FormValues>({
    mode: "uncontrolled",
    validateInputOnBlur: true,
    initialValues,
    validate: yupResolver(schema),
  });

  return (
    <form onSubmit={form.onSubmit(setSubmittedValues)}>
      <Stack align="stretch" justify="center">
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
        <PasswordInput
          {...form.getInputProps("password")}
          key={form.key("password")}
          label="Password"
          placeholder="Your password"
          required
          leftSection={<IconLock size={16} />}
          error={form.errors.password}
          radius="md"
        />
        <Button
          variant="gradient"
          loaderProps={{ type: "dots" }}
          type="submit"
          rightSection={<IconLogin />}
          onClick={handleLogin}
          loading={isPending}
        >
          Login
        </Button>
      </Stack>
    </form>
  );
}
