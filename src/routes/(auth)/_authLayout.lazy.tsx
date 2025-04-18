import {
  Stack,
  Container,
  Divider,
  Group,
  Paper,
  Title,
  Text,
} from "@mantine/core";
import {
  createLazyFileRoute,
  Outlet,
  useMatchRoute,
} from "@tanstack/react-router";
import { IconLock, IconUserCircle } from "@tabler/icons-react";
import { motion } from "motion/react";
import { CustomAnchor } from "ui-core/custom-anchor";

export const Route = createLazyFileRoute("/(auth)/_authLayout")({
  component: AuthLayout,
});

function AuthLayout() {
  const matchRoute = useMatchRoute();
  const isLogin = matchRoute({ to: "/login" });

  return (
    <Container size={480} my={40}>
      <Paper radius="md" p="xl" withBorder shadow="md">
        <Group my="md" justify="center">
          <motion.div
            key={isLogin ? "login" : "reset"}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {isLogin ? (
              <IconUserCircle
                size={64}
                stroke="1.5"
                color="var(--mantine-color-armygreen-filled)"
              />
            ) : (
              <IconLock
                size={64}
                stroke="1.5"
                color="var(--mantine-color-armygreen-filled)"
              />
            )}
          </motion.div>

          <Title ta="center" fw={400}>
            {isLogin ? "Login" : "Reset your password"}
          </Title>
        </Group>

        <Outlet />

        <Divider my="lg" label="or" labelPosition="center" />
        <Stack gap="xs" align="center" mt="md">
          <Text size="sm">
            Don't have an account?{" "}
            <CustomAnchor to="/register">Register</CustomAnchor>
          </Text>
          {isLogin && (
            <Text size="sm">
              <CustomAnchor to="/reset">Forgot your password?</CustomAnchor>
            </Text>
          )}
        </Stack>
      </Paper>
    </Container>
  );
}
