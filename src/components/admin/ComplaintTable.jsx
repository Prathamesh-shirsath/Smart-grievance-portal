import toast from "react-hot-toast";

import {
  updateComplaintStatus,
  markComplaintSolved,
} from "../../services/firestoreComplaintService";



/*import {
  updateComplaintStatus,
  deleteComplaint,
} from "../../services/firestoreComplaintService";*/

export default function ComplaintTable({
  complaints,
  refreshComplaints,
}) {
  const handleStatus =
    async (
      complaintId,
      status
    ) => {
      try {
        await updateComplaintStatus(
          complaintId,
          status
        );

        toast.success(
          `Marked as ${status}`
        );

        refreshComplaints();
      } catch (error) {
        toast.error(
          error.message
        );
      }
    };

  const handleSolve =
    async (
      complaintId
    ) => {
      const confirmDelete =
        window.confirm(
          "Mark complaint as solved and remove it?"
        );

      if (
        !confirmDelete
      )
        return;

      try {
        await markComplaintSolved(
          id
        );

        toast.success(
          "Complaint Solved"
        );

        refreshComplaints();
      } catch (error) {
        toast.error(
          error.message
        );
      }
    };

  return (
    <div className="bg-white rounded-[35px] shadow-lg border border-gray-100 overflow-hidden">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-50">

            <tr className="text-left text-gray-600">

              <th className="p-6">
                Complaint
              </th>

              <th className="p-6">
                Priority
              </th>

              <th className="p-6">
                Status
              </th>

              <th className="p-6">
                Ticket ID
              </th>

              <th className="p-6">
                Image
              </th>

              <th className="p-6">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>

            {complaints.map(
              (
                complaint
              ) => (
                <tr
                  key={
                    complaint.id
                  }
                  className="border-t"
                >

                  <td className="p-6">

                    <h3 className="font-semibold">
                      {
                        complaint.title
                      }
                    </h3>

                    <p className="text-gray-500 text-sm">
                      {
                        complaint.description
                      }
                    </p>
                  </td>

                  <td className="p-6">

                    <span
                      className={`px-4 py-2 rounded-full text-sm ${
                        complaint.priority ===
                        "Urgent"
                          ? "bg-red-100 text-red-600"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {complaint.priority ||
                        "Pending ML"}
                    </span>
                  </td>

                  <td className="p-6">

                    <span
                      className={`px-4 py-2 rounded-full text-sm ${
                        complaint.status ===
                        "Pending"
                          ? "bg-orange-100 text-orange-700"
                          : complaint.status ===
                            "Under Review"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {
                        complaint.status
                      }
                    </span>
                  </td>

                  <td className="p-6">
                    {
                      complaint.ticketId
                    }
                  </td>

                  <td className="p-6">

                    {complaint.imageUrl ? (
                      <a
                        href={
                          complaint.imageUrl
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary underline"
                      >
                        View
                      </a>
                    ) : (
                      "No Image"
                    )}
                  </td>

                  <td className="p-6 flex gap-2 flex-wrap">

                    {complaint.status !==
                      "Under Review" && (
                      <button
                        onClick={() =>
                          handleStatus(
                            complaint.id,
                            "Under Review"
                          )
                        }
                        className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl"
                      >
                        Review
                      </button>
                    )}

                    <button
                      onClick={() =>
                        handleSolve(
                          complaint.id
                        )
                      }
                      className="bg-green-100 text-green-700 px-4 py-2 rounded-xl"
                    >
                      Solve
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}