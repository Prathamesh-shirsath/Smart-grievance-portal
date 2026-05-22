import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminStatsCard from "../../components/admin/AdminStatsCard";
import ComplaintTable from "../../components/admin/ComplaintTable";

export default function SubAdminDashboard() {
  return (
    <div className="bg-background min-h-screen flex">

      <AdminSidebar />

      <main className="flex-1 lg:ml-[280px] p-8">

        {/* Top */}
        <div className="mb-10">

          <h1 className="text-4xl font-bold">
            Welcome Back,
            CSE Admin 👋
          </h1>

          <p className="text-gray-500 mt-2">
            Manage department
            grievances efficiently.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

          <AdminStatsCard
            title="Total Complaints"
            value="28"
            color="text-primary"
          />

          <AdminStatsCard
            title="Urgent"
            value="5"
            color="text-red-500"
          />

          <AdminStatsCard
            title="Under Review"
            value="9"
            color="text-blue-500"
          />

          <AdminStatsCard
            title="Solved"
            value="14"
            color="text-green-500"
          />
        </div>

        {/* Table */}
        <div>

          <h2 className="text-2xl font-bold mb-6">
            Department Complaints
          </h2>

          <ComplaintTable />
        </div>
      </main>
    </div>
  );
}