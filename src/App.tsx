import "./App.css";
import "@mantine/core/styles.css";
import { Layout } from "./components/Layout";
import { NoteProvider } from "./components/NoteProvider";
import { SideBar } from "./components/SideBar/SideBar";
import { AuthProvider } from "./components/AuthProvider";
import { Header } from "./components/Header/Header";

function App() {
  return (
    <AuthProvider>
      <NoteProvider>
        <div className="app">
          <Header />
          <div className="app__body">
            <SideBar />
            <Layout />
          </div>
        </div>
      </NoteProvider>
    </AuthProvider>
  );
}

export default App;
