import toast from "react-hot-toast";

import {
  updateComplaintStatus,
  markComplaintSolved,
} from "../../services/firestoreComplaintService";

export default function ComplaintTable({
  complaints,
  refreshComplaints,
}) {

  // Update Status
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
        console.error(
          error
        );

        toast.error(
          error.message
        );
      }
    };

  // Solve Complaint
  const handleSolve =
    async (
      complaintId
    ) => {
      const remark =
        prompt(
          "Enter admin remark:"
        );

      if (
        !remark?.trim()
      ) {
        toast.error(
          "Remark is required"
        );
        return;
      }

      try {
        await markComplaintSolved(
          complaintId,
          remark
        );

        toast.success(
          "Complaint Solved"
        );

        refreshComplaints();
      } catch (error) {
        console.error(
          error
        );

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

            {complaints
              .filter(
                (
                  complaint
                ) =>
                  complaint.status !==
                  "Solved"
              )
              .map(
                (
                  complaint
                ) => (
                  <tr
                    key={
                      complaint.id
                    }
                    className="border-t"
                  >

                    {/* Complaint */}
                    <td className="p-6">

                      <h3 className="font-semibold">
                        {
                          complaint.title
                        }
                      </h3>

                      <p className="text-gray-500 text-sm mt-1">
                        {
                          complaint.description
                        }
                      </p>
                    </td>

                    {/* Status */}
                    <td className="p-6">

                      <span
                        className={`px-4 py-2 rounded-full text-sm ${complaint.status ===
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

                    {/* Ticket */}
                    <td className="p-6 font-medium">
                      {
                        complaint.ticketId
                      }
                    </td>

                    {/* Image */}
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
                        <span className="text-gray-400">
                          No Image
                        </span>
                      )}
                    </td>

                    {/* Actions */}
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
                            className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-xl transition"
                          >
                            Review
                          </button>
                        )}

                      {complaint.status !==
                        "Solved" && (
                          <button
                            onClick={() =>
                              handleSolve(
                                complaint.id
                              )
                            }
                            className="bg-green-100 hover:bg-green-200 text-green-700 px-4 py-2 rounded-xl transition"
                          >
                            Solve
                          </button>
                        )}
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