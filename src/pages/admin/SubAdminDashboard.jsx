import {
  useEffect,
  useState,
} from "react";

import AdminSidebar from "../../components/admin/AdminSidebar";
import ComplaintTable from "../../components/admin/ComplaintTable";

import {
  getDepartmentComplaints,
} from "../../services/firestoreComplaintService";

export default function SubAdminDashboard() {
  const [complaints, setComplaints] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const adminData =
    JSON.parse(
      localStorage.getItem(
        "adminData"
      )
    );

  const fetchComplaints =
    async () => {
      try {
        const data =
          await getDepartmentComplaints(
            adminData.department
          );

        setComplaints(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchComplaints();
  }, []);

  return (
    <div className="bg-background min-h-screen flex">

      <AdminSidebar />

      <main className="flex-1 lg:ml-[280px] p-8">

        <div className="mb-10">

          <h1 className="text-4xl font-bold">
            Welcome Back,
            {
              adminData.department
            }{" "}
            Admin 👋
          </h1>

          <p className="text-gray-500 mt-2">
            Manage department grievances.
          </p>
        </div>

        {loading ? (
          <p>
            Loading...
          </p>
        ) : (
          <ComplaintTable
            complaints={
              complaints
            }
            refreshComplaints={
              fetchComplaints
            }
          />
        )}
      </main>
    </div>
  );
}