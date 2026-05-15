 import { Navigate, NavLink, Route, Routes } from "react-router-dom";
import logo from "./assets/logo.svg";
import EditRequest from "./pages/EditRequest";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";
import RequestDetails from "./pages/RequestDetails";
import Requests from "./pages/Requests";

 export default function App() {
  const navClass = ({ isActive }) =>
    `rounded px-3 py-2 text-sm font-medium ${
  isActive ? 'bg-emerald-700 text-white' : 'text-gray-700 hover:bg-gray-100'
 }`;

 return (
  <div className="min-h-screen">
      <header className="border-b bg-white">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <NavLink to="/" className="flex items-center gap-2 text-lg font-bold text-emerald-800">
            <img src={logo} alt="Leave Requests logo" className="h-8 w-8" />
            Leave Requests
          </NavLink>
          <div className="flex gap-2">
            <NavLink to="/" className={navClass}>
              Home
            </NavLink>
            <NavLink to="/requests/new" className={navClass}>
              New Request
            </NavLink>
            <NavLink to="/requests" className={navClass}>
              Requests
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
 <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/register" element={<Navigate to="/requests/new" replace />} />
  <Route path="/requests" element={<Requests />} />
  <Route path="/requests/new" element={<Register />} />
  <Route path="/requests/:id" element={<RequestDetails />} />
  <Route path="/requests/:id/edit" element={<EditRequest />} />
  <Route path="/404" element={<NotFound />} />
  <Route path="*" element={<Navigate to="/404" replace />} />
</Routes>
</main>
    </div>
  );
}
