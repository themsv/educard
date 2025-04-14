import React, { PropsWithChildren, useState } from "react";
import {
  createHashHistory,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { routeTree } from "../routeTree.gen";
import { AuthContext } from "../utils/useAuth";

const queryClient = new QueryClient();
export const isDev = import.meta.env.MODE === "development";

const TanStackRouterDevtools = !isDev
  ? () => null // Render nothing in production
  : React.lazy(() =>
      // Lazy load in development
      import("@tanstack/router-devtools").then((res) => ({
        default: res.TanStackRouterDevtools,
        // For Embedded Mode
        // default: res.TanStackRouterDevtoolsPanel
      })),
    );

// Create a new router instance
const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  history: createHashHistory(),
  context: {
    queryClient,
    auth: undefined!, // This will be set after we wrap the app in an AuthProvider
  },
});
// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

type AuthState = {
  token: string;
  orgId: string;
  userId: string;
  role: "ADMIN" | "TEACHER" | "STUDENT" | "SUPER-ADMIN";
};

export type AuthContextType = {
  authState: AuthState | null;
  isAuthenticated: boolean;
  login: (auth: AuthState) => void;
  logout: () => void;
};

function AuthProvider({ children }: Readonly<PropsWithChildren>) {
  const [authState, setAuthState] = useState<AuthState | null>(null);
  const login = (auth: AuthState) => {
    setAuthState(auth);
  };
  const logout = () => setAuthState(null);

  return (
    <AuthContext.Provider
      value={{ authState, login, logout, isAuthenticated: !!authState }}
    >
      <RouterProvider router={router} context={{ auth: authState }} />
      <TanStackRouterDevtools router={router} />
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
