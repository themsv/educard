import { AppShell, Button, Group } from "@mantine/core";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { IconBooks, IconLogin } from "@tabler/icons-react";

export const Route = createFileRoute("/(auth)")({
  component: RouteComponent,
});

function RouteComponent() {
  return <AuthLayout />;
}

function AuthLayout() {
  return (
    <AppShell header={{ height: 72 }} p="lg">
      <AppHeader />
      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}

function AppHeader() {
  return (
    <AppShell.Header>
      <Group p="lg" justify="space-between">
        <Link to="/">
          <IconBooks size={38} color="var(--mantine-color-armygreen-filled)" />
        </Link>

        <Link to="/login">
          <Button variant="outline" rightSection={<IconLogin size={24} />}>
            Login
          </Button>
        </Link>
      </Group>
    </AppShell.Header>
  );
}
