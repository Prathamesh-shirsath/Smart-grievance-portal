
import AddAdminModal from "../../components/admin/AddAdminModal";



import {
  useEffect,
  useState,
} from "react";

import AdminSidebar from "../../components/admin/AdminSidebar";

import SuperAdminComplaintTable from "../../components/admin/SuperAdminComplaintTable";

import {
  getAllComplaints,
} from "../../services/firestoreComplaintService";

export default function SuperAdminDashboard() {
  const [complaints, setComplaints] =
    useState([]);


  const [showModal, setShowModal] =
    useState(false);


  const [loading, setLoading] =
    useState(true);

  const fetchComplaints =
    async () => {
      try {
        const data =
          await getAllComplaints();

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
            Super Admin Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Monitor complaints
            across all departments.
          </p>

          <button
            onClick={() =>
              setShowModal(true)
            }
            className="bg-primary text-white px-6 py-3 rounded-2xl shadow-lg"
          >
            + Create Admin
          </button>


        </div>
        

        <div className="mb-8 grid md:grid-cols-4 gap-5">

          <div className="bg-white rounded-[30px] p-6 shadow">
            <h3 className="text-gray-500">
              Total Complaints
            </h3>

            <h2 className="text-3xl font-bold mt-2">
              {
                complaints.length
              }
            </h2>
          </div>

          <div className="bg-red-50 rounded-[30px] p-6 shadow">
            <h3>
              Urgent
            </h3>

            <h2 className="text-3xl font-bold">
              {
                complaints.filter(
                  (
                    c
                  ) =>
                    c.priority ===
                    "Urgent"
                ).length
              }
            </h2>
          </div>

          <div className="bg-yellow-50 rounded-[30px] p-6 shadow">
            <h3>
              Medium
            </h3>

            <h2 className="text-3xl font-bold">
              {
                complaints.filter(
                  (
                    c
                  ) =>
                    c.priority ===
                    "Medium"
                ).length
              }
            </h2>
          </div>

          <div className="bg-green-50 rounded-[30px] p-6 shadow">
            <h3>
              Not Urgent
            </h3>

            <h2 className="text-3xl font-bold">
              {
                complaints.filter(
                  (
                    c
                  ) =>
                    c.priority ===
                    "Not Urgent"
                ).length
              }
            </h2>
          </div>
        </div>

        {loading ? (
          <p>
            Loading...
          </p>
        ) : (
          <SuperAdminComplaintTable
            complaints={
              complaints
            }
            refreshComplaints={
              fetchComplaints
            }
          />
        )}

        {showModal && (
          <AddAdminModal
            onClose={() =>
              setShowModal(false)
            }
          />
        )}




      </main>
    </div>
  );


};
