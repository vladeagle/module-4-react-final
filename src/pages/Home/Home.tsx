import { Link } from "react-router-dom";
import { useAuthContext } from "../../hooks/useNoteContext";

export function Home() {
  const auth = useAuthContext();

  return (
    <>
      <div className="home">
        <h1>Добро пожаловать в iЗаметки!</h1>
        <h2>
          {auth?.user === null ? (
            <>
              <Link to="/login">Авторизуйтесь</Link>, чтобы просматривать Заметки
            </>
          ) : (
            <>
              Выберите заметку для просмотра <br /> или&nbsp;
              <Link to="/new-note">создайте новую</Link>
            </>
          )}
        </h2>
      </div>
    </>
  );
}
