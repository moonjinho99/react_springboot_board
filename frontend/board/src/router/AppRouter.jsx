import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import BoardList from "../pages/BoardList";
import BoardWrite from "../pages/BoardWrite";
import BoardDetail from "../pages/BoardDetail";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<BoardList />} />
        <Route path="/write" element={<BoardWrite />} />
        <Route path="/boards/:id" element={<BoardDetail />} />
      </Routes>
    </BrowserRouter>
  );
}
