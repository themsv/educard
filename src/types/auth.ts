import { USER_ROLE, Credentials } from "./login";
import { UserInfo } from "./user";

export interface AuthState {
  refresh: string;
  access: string;
  role: USER_ROLE | null;
  isAuthenticated: boolean;
}

export interface AuthContextType {
  authState: AuthState;
  isPending: boolean;
  login: (credentials: Credentials, cb: () => void) => Promise<void>;
  logout: () => void;
  user: UserInfo | null;
}
