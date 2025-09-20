import { useState, type FC, type ReactNode } from "react";
import { AuthContext } from "../../contexts/AuthContext";

export const AuthProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<string | null>(
    () => localStorage.getItem("user") || null
  );

  const signIn = (user: string, callback: () => void) => {
    console.log();

    setUser(user);
    localStorage.setItem("user", user);
    callback();
  };

  const signOut = (callback: () => void) => {
    setUser(null);
    localStorage.removeItem("user");
    callback();
  };

  const value = {
    user,
    signIn,
    signOut,
  };

  return <AuthContext value={value}>{children}</AuthContext>;
};
