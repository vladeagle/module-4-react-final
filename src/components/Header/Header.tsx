import { AuthStatus } from "../AuthStatus";

export function Header() {
  return (
    <div className="app__header">
      <div className="header__container">
        {/* Тут поле для поиска */}
        <div className="header__user">
          <AuthStatus />
        </div>
      </div>
    </div>
  );
}
