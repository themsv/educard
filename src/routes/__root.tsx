import {
  createRootRouteWithContext,
  Link,
  Outlet,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { AppShell, Button, Group } from "@mantine/core";
import type { QueryClient } from "@tanstack/react-query";
import { IconLogin, IconLogout, IconBooks } from "@tabler/icons-react";
import { AuthState } from "providers/AuthProvider";
import useAuth from "../utils/useAuth";

type MyRootContext = {
  auth: AuthState;
  queryClient: QueryClient;
};

export const Route = createRootRouteWithContext<MyRootContext>()({
  component: RootLayout,
});

function RootLayout() {
  return (
    <AppShell header={{ height: 72 }} p="lg">
      <AppHeader />
      <AppShell.Main>
        <Outlet />
        <TanStackRouterDevtools />
      </AppShell.Main>
    </AppShell>
  );
}

function AppHeader() {
  const { authState, logout } = useAuth();
  return (
    <AppShell.Header>
      <Group p="lg" justify="space-between">
        <Link to={"/"}>
          <IconBooks size={38} color="var(--mantine-color-armygreen-filled)" />
        </Link>
        <Group>
          {authState.isAuthenticated ? (
            <Link to="/">
              <Button
                variant="outline"
                rightSection={<IconLogout size={24} />}
                onClick={logout}
              >
                Logout
              </Button>
            </Link>
          ) : (
            <Link to="/login">
              <Button variant="outline" rightSection={<IconLogin size={24} />}>
                Login
              </Button>
            </Link>
          )}
        </Group>
      </Group>
    </AppShell.Header>
  );
}
