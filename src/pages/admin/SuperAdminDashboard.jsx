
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
        

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          {/* Total Complaints */}
          <div className="bg-white rounded-[35px] p-8 shadow">

            <h3 className="text-gray-500 text-lg">
              Total Complaints
              Received
            </h3>

            <h1 className="text-5xl font-bold mt-4 text-primary">
              {complaints.length}
            </h1>
          </div>

          {/* Pending */}
          <div className="bg-white rounded-[35px] p-8 shadow">

            <h3 className="text-gray-500 text-lg">
              Pending
            </h3>

            <h1 className="text-5xl font-bold mt-4 text-orange-500">
              {
                complaints.filter(
                  (
                    complaint
                  ) =>
                    complaint.status ===
                    "Pending"
                ).length
              }
            </h1>
          </div>

          {/* Solved */}
          <div className="bg-white rounded-[35px] p-8 shadow">

            <h3 className="text-gray-500 text-lg">
              Solved
            </h3>

            <h1 className="text-5xl font-bold mt-4 text-green-600">
              {
                complaints.filter(
                  (
                    complaint
                  ) =>
                    complaint.status ===
                    "Solved"
                ).length
              }
            </h1>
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
