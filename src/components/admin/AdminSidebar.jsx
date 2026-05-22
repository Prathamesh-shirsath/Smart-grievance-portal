import {
  LayoutDashboard,
  FileText,
  AlertTriangle,
  CircleCheckBig,
  Settings,
  LogOut,
} from "lucide-react";

export default function AdminSidebar() {
  return (
    <aside className="w-[280px] h-screen bg-white border-r border-gray-200 fixed left-0 top-0 p-6 hidden lg:block">

      {/* Logo */}
      <div className="mb-10">

        <h1 className="text-2xl font-bold text-primary">
          Smart Portal
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          CSE Admin Panel
        </p>
      </div>

      {/* Menu */}
      <nav className="space-y-3">

        <SidebarItem
          icon={<LayoutDashboard size={20} />}
          title="Dashboard"
          active
        />

        <SidebarItem
          icon={<FileText size={20} />}
          title="Department Complaints"
        />

        <SidebarItem
          icon={<AlertTriangle size={20} />}
          title="Urgent Complaints"
        />

        <SidebarItem
          icon={<CircleCheckBig size={20} />}
          title="Resolved Complaints"
        />

        <SidebarItem
          icon={<Settings size={20} />}
          title="Settings"
        />

        <SidebarItem
          icon={<LogOut size={20} />}
          title="Logout"
        />
      </nav>
    </aside>
  );
}

function SidebarItem({
  icon,
  title,
  active,
}) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl transition duration-300 ${
        active
          ? "bg-primary text-white shadow-lg"
          : "hover:bg-gray-100 text-gray-700"
      }`}
    >
      {icon}
      {title}
    </button>
  );
}