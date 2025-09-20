import { createContext } from "react";
import type { IUserContextType } from "../../interfaces/auth-context-type.interface";

export const AuthContext = createContext<IUserContextType>({
  user: null,
  signIn: () => {},
  signOut: () => {},
});
