import {
  Routes,
  Route,
} from "react-router-dom";

// Student Pages
import Home from "../pages/student/Home";
import AddComplaint from "../pages/student/AddComplaint";
import TrackComplaint from "../pages/student/TrackComplaint";
import Complaints from "../pages/student/Complaints";

// Admin Pages
import Login from "../pages/admin/Login";
import SubAdminDashboard from "../pages/admin/SubAdminDashboard";
import SuperAdminDashboard from "../pages/admin/SuperAdminDashboard";

// Sub Admin Pages
import AdminComplaints from "../pages/admin/AdminComplaints";
import AdminUrgentComplaints from "../pages/admin/AdminUrgentComplaints";
import AdminResolvedComplaints from "../pages/admin/AdminResolvedComplaints";
import AdminSettings from "../pages/admin/AdminSettings";

// Super Admin Pages
import SuperAdminComplaints from "../pages/admin/SuperAdminComplaints";
import SuperAdminUrgent from "../pages/admin/SuperAdminUrgent";
import SuperAdminResolved from "../pages/admin/SuperAdminResolved";
import SuperAdminSettings from "../pages/admin/SuperAdminSettings";

export default function AppRoutes() {
  return (
    <Routes>

      {/* Student */}

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/add-complaint"
        element={
          <AddComplaint />
        }
      />

      <Route
        path="/track"
        element={
          <TrackComplaint />
        }
      />

      <Route
        path="/complaints"
        element={
          <Complaints />
        }
      />

      {/* Login */}

      <Route
        path="/admin/login"
        element={<Login />}
      />

      {/* Sub Admin */}

      <Route
        path="/admin/dashboard"
        element={
          <SubAdminDashboard />
        }
      />

      <Route
        path="/admin/complaints"
        element={
          <AdminComplaints />
        }
      />

      <Route
        path="/admin/urgent"
        element={
          <AdminUrgentComplaints />
        }
      />

      <Route
        path="/admin/resolved"
        element={
          <AdminResolvedComplaints />
        }
      />

      <Route
        path="/admin/settings"
        element={
          <AdminSettings />
        }
      />

      {/* Super Admin */}

      <Route
        path="/super-admin/dashboard"
        element={
          <SuperAdminDashboard />
        }
      />

      <Route
        path="/super-admin/complaints"
        element={
          <SuperAdminComplaints />
        }
      />

      <Route
        path="/super-admin/urgent"
        element={
          <SuperAdminUrgent />
        }
      />

      <Route
        path="/super-admin/resolved"
        element={
          <SuperAdminResolved />
        }
      />

      <Route
        path="/super-admin/settings"
        element={
          <SuperAdminSettings />
        }
      />

    </Routes>
  );
}