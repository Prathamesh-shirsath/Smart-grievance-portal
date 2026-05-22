import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminStatsCard from "../../components/admin/AdminStatsCard";

import {
  Building2,
  Users,
  TriangleAlert,
  CircleCheckBig,
  TrendingUp,
  Search,
} from "lucide-react";

export default function SuperAdminDashboard() {
  const departments = [
    "CSE",
    "AIDS",
    "VLSI",
    "ACT",
    "ECE",
    "Electrical",
    "Mechanical",
    "Library",
    "Sport",
    "Canteen",
    "Boys Hostel",
    "Girls Hostel",
  ];

  const complaints = [
    {
      title: "Water Leakage",
      department: "Boys Hostel",
      priority: "Urgent",
      status: "Pending",
      confidence: "96%",
      admin: "Hostel Admin",
    },

    {
      title: "Fan Not Working",
      department: "ECE",
      priority: "Not Urgent",
      status: "Under Review",
      confidence: "82%",
      admin: "ECE Admin",
    },
  ];

  return (
    <div className="bg-background min-h-screen flex">

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main */}
      <main className="flex-1 lg:ml-[280px] p-8">

        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between gap-5 mb-10">

          <div>
            <h1 className="text-4xl font-bold">
              Welcome Back, Super Admin 👋
            </h1>

            <p className="text-gray-500 mt-2">
              Monitor and manage grievances
              across all departments.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-[350px]">

            <Search
              className="absolute left-5 top-5 text-gray-400"
              size={20}
            />

            <input
              type="text"
              placeholder="Search complaints..."
              className="w-full border border-gray-300 rounded-2xl py-4 pl-14 pr-5 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

          <AdminStatsCard
            title="Total Complaints"
            value="245"
            color="text-primary"
          />

          <AdminStatsCard
            title="Urgent Complaints"
            value="38"
            color="text-red-500"
          />

          <AdminStatsCard
            title="Solved Complaints"
            value="160"
            color="text-green-500"
          />

          <AdminStatsCard
            title="Department Admins"
            value="12"
            color="text-blue-500"
          />
        </div>

        {/* Analytics Cards */}
        <div className="grid lg:grid-cols-3 gap-6 mb-10">

          <div className="glass-card rounded-[35px] p-6">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500">
                  Most Reported Department
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  Boys Hostel
                </h2>
              </div>

              <Building2
                size={35}
                className="text-primary"
              />
            </div>
          </div>

          <div className="glass-card rounded-[35px] p-6">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500">
                  Active Admins
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  12
                </h2>
              </div>

              <Users
                size={35}
                className="text-green-500"
              />
            </div>
          </div>

          <div className="glass-card rounded-[35px] p-6">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500">
                  Resolution Rate
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  84%
                </h2>
              </div>

              <TrendingUp
                size={35}
                className="text-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Departments */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold mb-6">
            Department Overview
          </h2>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">

            {departments.map((dept) => (
              <div
                key={dept}
                className="bg-white rounded-[30px] p-6 shadow-sm border border-gray-100 hover:shadow-lg transition duration-300"
              >
                <h3 className="font-bold text-lg">
                  {dept}
                </h3>

                <p className="text-gray-500 mt-2">
                  Total Complaints: 18
                </p>

                <p className="text-gray-500">
                  Pending: 4
                </p>

                <p className="text-gray-500">
                  Solved: 14
                </p>

                <button className="mt-5 bg-primary text-white px-5 py-3 rounded-2xl w-full">
                  View Department
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Complaint Monitoring */}
        <section>

          <h2 className="text-2xl font-bold mb-6">
            All Complaints
          </h2>

          <div className="bg-white rounded-[35px] shadow-lg border border-gray-100 overflow-hidden">

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-gray-50">

                  <tr className="text-left text-gray-600">

                    <th className="p-6">
                      Complaint
                    </th>

                    <th className="p-6">
                      Department
                    </th>

                    <th className="p-6">
                      Priority
                    </th>

                    <th className="p-6">
                      Status
                    </th>

                    <th className="p-6">
                      AI Confidence
                    </th>

                    <th className="p-6">
                      Assigned Admin
                    </th>
                  </tr>
                </thead>

                <tbody>

                  {complaints.map(
                    (item, index) => (
                      <tr
                        key={index}
                        className="border-t"
                      >
                        <td className="p-6 font-medium">
                          {item.title}
                        </td>

                        <td className="p-6">
                          {item.department}
                        </td>

                        <td className="p-6">

                          <span
                            className={`px-4 py-2 rounded-full text-sm ${
                              item.priority ===
                              "Urgent"
                                ? "bg-red-100 text-red-600"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {
                              item.priority
                            }
                          </span>
                        </td>

                        <td className="p-6">

                          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
                            {
                              item.status
                            }
                          </span>
                        </td>

                        <td className="p-6">
                          {
                            item.confidence
                          }
                        </td>

                        <td className="p-6">
                          {item.admin}
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}