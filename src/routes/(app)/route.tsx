import { AppShell, Button, Group } from "@mantine/core";
import {
  createFileRoute,
  Link,
  Outlet,
  redirect,
} from "@tanstack/react-router";
import { IconBooks, IconLogout } from "@tabler/icons-react";
import AbilityContext, {
  buildAbilityFor,
} from "providers/ability/AbilityContext";
import useAuth from "utils/useAuth";
import { AppNav } from "components/navigation/AppNav";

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
  component: AppLayout,
});

function AppLayout() {
  const { authState } = useAuth();

  if (authState.role) {
    const ability = buildAbilityFor(authState.role);
    return (
      <AppShell
        header={{ height: 72 }}
        navbar={{
          width: 128,
          breakpoint: "sm",
          collapsed: { mobile: true },
        }}
        p="lg"
      >
        <AppHeader />
        <AppShell.Navbar>
          <AppNav />
        </AppShell.Navbar>
        <AppShell.Main>
          <AbilityContext.Provider value={ability}>
            <Outlet />
          </AbilityContext.Provider>
        </AppShell.Main>
      </AppShell>
    );
  }
}

function AppHeader() {
  const { logout } = useAuth();
  return (
    <AppShell.Header>
      <Group p="lg" justify="space-between">
        <Link to={"/admin"}>
          <IconBooks size={38} color="var(--mantine-color-armygreen-filled)" />
        </Link>
        <Group>
          <Link to="/">
            <Button
              variant="outline"
              rightSection={<IconLogout size={24} />}
              onClick={logout}
            >
              Logout
            </Button>
          </Link>
        </Group>
      </Group>
    </AppShell.Header>
  );
}
