import { useCallback, useState } from "react";
import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "@mantine/form";
import {
  Button,
  Group,
  Image,
  PasswordInput,
  Stack,
  TextInput,
} from "@mantine/core";
import { yupResolver } from "mantine-form-yup-resolver";
import * as yup from "yup";
import { IconLogin } from "@tabler/icons-react";
import useAuth from "utils/useAuth";
export const Route = createLazyFileRoute("/(auth)/login")({
  component: Login,
});

const schema = yup.object().shape({
  username: yup.string().label("User Name").required().email(),
  password: yup.string().label("Password").required(),
});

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

  const form = useForm({
    mode: "uncontrolled",
    validateInputOnBlur: true,
    initialValues,
    validate: yupResolver(schema),
  });

  return (
    <Group justify="space-evenly" py="lg">
      <Image
        src="https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=2763&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="School campus"
        h="360"
        w="420"
      />
      <form onSubmit={form.onSubmit(setSubmittedValues)}>
        <Stack align="stretch" justify="center" w={420}>
          <TextInput
            {...form.getInputProps("username")}
            key={form.key("username")}
            label="User Name"
            placeholder="Username"
            required
          />
          <PasswordInput
            {...form.getInputProps("password")}
            key={form.key("password")}
            label="Password"
            placeholder="Your password"
            required
          />
          <Button
            type="submit"
            rightSection={<IconLogin />}
            onClick={handleLogin}
            loading={isPending}
          >
            Login
          </Button>
        </Stack>
      </form>
    </Group>
  );
}
