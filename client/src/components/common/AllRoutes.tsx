import Contracts from "@/pages/Contracts";
import Dashboard from "@/pages/Dashboard";
import Developers from "@/pages/Developers";
import Login from "@/pages/Login";
import Profile from "@/pages/Profile";
import Projects from "@/pages/Projects";
import Settings from "@/pages/Settings";
import { Routes, Route } from "react-router-dom";
export default function AllRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/developers" element={<Developers />} />
      <Route path="/contracts" element={<Contracts />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}
