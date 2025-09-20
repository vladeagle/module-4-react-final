import { Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import { SignIn } from "../SignIn/SignIn";
import { PrivateRoute } from "../PrivateRoute";

const Home = lazy(() => import("../../pages/Home"));
const NewNote = lazy(() => import("../../pages/NewNote"));
const Note = lazy(() => import("../../pages/Note"));
const NotFound = lazy(() => import("../../pages/NotFound"));

export function Layout() {
  return (
    <div className="workspace">
      <Suspense fallback={<h1>Загрузка страницы...</h1>}>
        <Routes>
          <Route
            path="/"
            element={
              <Home />
            }
          ></Route>

          <Route
            path="/login"
            element={
              <SignIn />
            }
          ></Route>

          <Route
            path="/new-note"
            element={
              <PrivateRoute>
                <NewNote />
              </PrivateRoute>
            }
          ></Route>

          <Route
            path="/notes/:id"
            element={
              <PrivateRoute>
                <Note />
              </PrivateRoute>
            }
          ></Route>

          <Route path="*" element={<NotFound />}></Route>
        </Routes>
      </Suspense>
    </div>
  );
}
