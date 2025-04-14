import { PropsWithChildren, useState } from "react";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { useLocalStorage } from "@mantine/hooks";
import axios from "axios";
import useLogin from "api/useLogin";
import { AuthContext } from "utils/useAuth";
import { Credentials, LoginResponse, USER_ROLE } from "types/login";
import { EDUCARD_SECRETS } from "const/storage";
import { UserInfo } from "types/user";
import { routeTree } from "../routeTree.gen";

const queryClient = new QueryClient();

// Create a new router instance
const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  // Since we're using React Query, we don't want loader calls to ever be stale
  // This will ensure that the loader is always called when the route is preloaded or visited
  defaultPreloadStaleTime: 0,
  scrollRestoration: true,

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
  login: (credentials: Credentials, cb: () => void) => Promise<void>;
  logout: () => void;
  user: UserInfo | null;
};

const initialAuthState = {
  refresh: "",
  access: "",
  role: null,
  isAuthenticated: false,
};

function AuthProvider({ children }: Readonly<PropsWithChildren>) {
  const [authState, setAuthState] = useState<AuthState>(initialAuthState);
  const [user, setUser] = useState<UserInfo | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, setSecret] = useLocalStorage({
    key: EDUCARD_SECRETS,
    defaultValue: {
      access: initialAuthState.access,
      refresh: initialAuthState.refresh,
    },
  });

  const { mutateAsync, isPending } = useLogin();
  const login = async (credentials: Credentials, cb: () => void) => {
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
        setUser(data.user_data);
        cb();
      },
    });
  };
  const logout = () => {
    setAuthState(initialAuthState);
    setSecret({
      access: initialAuthState.access,
      refresh: initialAuthState.refresh,
    });
    setUser(null);
    delete axios.defaults.headers.Authorization;
  };

  const value = {
    authState,
    login,
    logout,
    isPending,
    user,
  };

  return (
    <AuthContext.Provider value={value}>
      <RouterProvider router={router} context={{ auth: value.authState }} />
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
