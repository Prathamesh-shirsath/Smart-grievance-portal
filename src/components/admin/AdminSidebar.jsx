import {
  LayoutDashboard,
  FileText,
  AlertTriangle,
  CheckCircle,
  Settings,
  LogOut,
} from "lucide-react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

export default function AdminSidebar() {
  const navigate =
    useNavigate();

  const admin =
    JSON.parse(
      localStorage.getItem(
        "adminData"
      )
    );

  const isSuperAdmin =
    admin?.role ===
    "super_admin";

  const sidebarItems =
    isSuperAdmin
      ? [
        {
          name:
            "Dashboard",
          path:
            "/super-admin/dashboard",
          icon:
            LayoutDashboard,
        },

        {
          name:
            "Department Complaints",
          path:
            "/super-admin/complaints",
          icon:
            FileText,
        },

        {
          name:
            "Urgent Complaints",
          path:
            "/super-admin/urgent",
          icon:
            AlertTriangle,
        },

        {
          name:
            "Resolved Complaints",
          path:
            "/super-admin/resolved",
          icon:
            CheckCircle,
        },

        {
          name:
            "Settings",
          path:
            "/super-admin/settings",
          icon:
            Settings,
        },
      ]
      : [
        {
          name:
            "Dashboard",
          path:
            "/admin/dashboard",
          icon:
            LayoutDashboard,
        },

        {
          name:
            "Department Complaints",
          path:
            "/admin/complaints",
          icon:
            FileText,
        },

        {
          name:
            "Urgent Complaints",
          path:
            "/admin/urgent",
          icon:
            AlertTriangle,
        },

        {
          name:
            "Resolved Complaints",
          path:
            "/admin/resolved",
          icon:
            CheckCircle,
        },

        {
          name:
            "Settings",
          path:
            "/admin/settings",
          icon:
            Settings,
        },
      ];

  const logout =
    () => {
      localStorage.removeItem(
        "adminData"
      );

      navigate(
        "/"
      );
    };

  return (
    <aside className="fixed left-0 top-0 w-[280px] h-screen bg-white shadow-xl border-r p-6 flex flex-col">

      {/* Logo */}
      <div className="mb-10">

        <h1 className="text-2xl font-bold text-primary">
          Smart Portal
        </h1>

        <p className="text-gray-500 text-sm mt-1">
          {admin?.role ===
            "super_admin"
            ? "Super Admin"
            : `${admin?.department} Admin`}
        </p>
      </div>

      {/* Menu */}
      <nav className="flex-1 space-y-2">

        {sidebarItems.map(
          (item) => {
            const Icon =
              item.icon;

            return (
              <NavLink
                key={
                  item.name
                }
                to={
                  item.path
                }
                className={({
                  isActive,
                }) =>
                  `flex items-center gap-4 p-4 rounded-2xl transition duration-300 ${isActive
                    ? "bg-primary text-white shadow-lg"
                    : "hover:bg-gray-100 text-gray-700"
                  }`
                }
              >
                <Icon
                  size={22}
                />

                {
                  item.name
                }
              </NavLink>
            );
          }
        )}
      </nav>

      {/* Logout */}
      <button
        onClick={logout}
        className="flex items-center gap-4 p-4 rounded-2xl hover:bg-red-50 text-red-500 transition"
      >
        <LogOut
          size={22}
        />

        Logout
      </button>
    </aside>
  );
}