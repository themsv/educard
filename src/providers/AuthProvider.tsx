import React, { PropsWithChildren, useState } from "react";
import {
  createHashHistory,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { useLocalStorage } from "@mantine/hooks";
import axios from "axios";
import useLogin from "api/useLogin";
import { AuthContext } from "utils/useAuth";
import { Credentials, LoginResponse, USER_ROLE } from "types/login";
import { EDUCARD_SECRETS } from "const/storage";
import { routeTree } from "../routeTree.gen";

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

export type AuthState = {
  refresh: string;
  access: string;
  role: USER_ROLE | null;
  isAuthenticated: boolean;
};

export type AuthContextType = {
  authState: AuthState;
  isPending: boolean;
  login: (credentials: Credentials) => Promise<void>;
  logout: () => void;
};

const initialAuthState = {
  refresh: "",
  access: "",
  role: null,
  isAuthenticated: false,
};

function AuthProvider({ children }: Readonly<PropsWithChildren>) {
  const [authState, setAuthState] = useState<AuthState>(initialAuthState);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, setSecret] = useLocalStorage({
    key: EDUCARD_SECRETS,
    defaultValue: {
      access: initialAuthState.access,
      refresh: initialAuthState.refresh,
    },
  });

  const { mutateAsync, isPending } = useLogin();
  const login = async (credentials: Credentials) => {
    await mutateAsync(credentials, {
      onSuccess: (data: LoginResponse) => {
        const { access, refresh } = data;
        axios.defaults.headers.Authorization = `Bearer ${access}`;
        setAuthState({
          refresh,
          access,
          role: data.role,
          isAuthenticated: true,
        });
        setSecret({
          access,
          refresh,
        });
      },
    });
  };
  const logout = () => {
    setAuthState(initialAuthState);
    setSecret({
      access: initialAuthState.access,
      refresh: initialAuthState.refresh,
    });
    delete axios.defaults.headers.Authorization;
  };

  const value = {
    authState,
    login,
    logout,
    isPending,
  };

  return (
    <AuthContext.Provider value={value}>
      <RouterProvider router={router} context={{ auth: value.authState }} />
      <TanStackRouterDevtools router={router} />
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
