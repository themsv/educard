import { Stack, Text, Title } from "@mantine/core";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import AbilityContext, {
  buildAbilityFor,
} from "providers/ability/AbilityContext";
import useAuth from "utils/useAuth";

export const Route = createFileRoute("/(app)")({
  beforeLoad: ({ context, location }) => {
    // If the user is logged out, redirect them to the login page
    if (!context.auth.isAuthenticated) {
      throw redirect({
        to: "/login",
        search: {
          // Use the current location to power a redirect after login
          // (Do not use `router.state.resolvedLocation` as it can
          // potentially lag behind the actual current location)
          redirect: location.href,
        },
      });
    }
  },
  component: AuthLayout,
});

function AuthLayout() {
  const { user, authState } = useAuth();

  if (authState.role) {
    const ability = buildAbilityFor(authState.role);
    return (
      <Stack p="md" gap="xs">
        <Title order={3}>
          Welcome, {user?.first_name + " " + user?.last_name}
        </Title>
        <Text>You have logged in as {authState.role}</Text>
        <AbilityContext.Provider value={ability}>
          <Outlet />
        </AbilityContext.Provider>
      </Stack>
    );
  }
}
