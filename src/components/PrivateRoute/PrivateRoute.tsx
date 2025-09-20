import type { FC, ReactNode } from "react";
import { useAuthContext } from "../../hooks/useNoteContext";
import { Navigate, useLocation } from "react-router-dom";

export const PrivateRoute: FC<{ children: ReactNode }> = ({ children }) => {
  const auth = useAuthContext();
  const location = useLocation();

  if (auth?.user === null) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
};
