import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "@mantine/core";
import { useAuthContext } from "../../hooks/useNoteContext";

export function AuthStatus() {
  const auth = useAuthContext();
  const navigate = useNavigate();

  const onSingOut = () => {
    auth?.signOut(() => navigate("/"));
  };

  if (auth?.user === null) {
    return (
      <NavLink to="/login" className="link-btn">
        Авторизоваться
      </NavLink>
    );
  }

  return (
    <div className="user">
      <div className="user__name">{auth?.user}</div>
      <Button onClick={onSingOut} color="yellow" radius="md" size="md">
        Выйти
      </Button>
    </div>
  );
}
