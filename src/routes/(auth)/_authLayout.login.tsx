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

// saivenkat@yopmail.com
// Educard@25
// ✅ Types inferred from schema
type LoginForm = yup.InferType<typeof schema>;
const initialValues = {
  username: "",
  password: "",
};
function Login() {
  const { login, isPending } = useAuth();
  const navigate = useNavigate();

  const form = useForm<LoginForm>({
    mode: "uncontrolled",
    validateInputOnBlur: true,
    initialValues,
    validate: yupResolver(schema),
  });

  return (
    <form
      onSubmit={form.onSubmit((values) =>
        login(values, () => navigate({ to: "/admin" })),
      )}
    >
      <Stack align="stretch" justify="center">
        <TextInput
          {...form.getInputProps("username")}
          key={form.key("username")}
          label="User Name"
          placeholder="Username"
          required
          leftSection={<IconAt size={18} />}
          radius="md"
        />
        <PasswordInput
          {...form.getInputProps("password")}
          key={form.key("password")}
          label="Password"
          placeholder="Your password"
          required
          leftSection={<IconLock size={18} />}
          radius="md"
        />
        <Button
          variant="gradient"
          loaderProps={{ type: "dots" }}
          type="submit"
          leftSection={<IconLogin />}
          loading={isPending}
        >
          Login
        </Button>
      </Stack>
    </form>
  );
}
