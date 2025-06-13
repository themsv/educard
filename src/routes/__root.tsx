import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import type { QueryClient } from "@tanstack/react-query";
import { AuthState } from "types/auth";

type MyRootContext = {
  auth: AuthState;
  queryClient: QueryClient;
};

export const Route = createRootRouteWithContext<MyRootContext>()({
  component: RootLayout,
});

function RootLayout() {
  return (
    <>
      <Outlet />
      <TanStackRouterDevtools />
    </>
  );
}
