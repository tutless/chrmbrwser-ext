import { HashRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import ChatPage from "./pages/ChatPage";
import ChatsPage from "./pages/ChatsPage";
import LoginPage from "./pages/LoginPage";
import AuthPage from "./pages/AuthPage";
import LoggedUser from "./pages/LoggedUser";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/:id?" element={<ChatPage />} />
        <Route path="/chats" element={<ChatsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/logged-user" element={<LoggedUser />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
