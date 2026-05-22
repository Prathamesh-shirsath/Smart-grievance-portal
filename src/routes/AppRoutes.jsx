import { Routes, Route } from "react-router-dom";

import Home from "../pages/student/Home";
import AddComplaint from "../pages/student/AddComplaint";
import TrackComplaint from "../pages/student/TrackComplaint";
import Complaints from "../pages/student/Complaints";
import Login from "../pages/admin/Login";
import SubAdminDashboard from "../pages/admin/SubAdminDashboard";
import SuperAdminDashboard from "../pages/admin/SuperAdminDashboard";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/complaints"
        element={<Complaints />}
      />

      <Route
        path="/add-complaint"
        element={<AddComplaint />}
      />

      <Route
        path="/track"
        element={<TrackComplaint />}
      />

      <Route
         path="/admin/login"
         element={<Login />}
      />

      <Route
         path="/admin/dashboard"
         element={<SubAdminDashboard />}
      />
      
<Route
  path="/super-admin/dashboard"
  element={<SuperAdminDashboard />}
/>

    </Routes>
  );
}