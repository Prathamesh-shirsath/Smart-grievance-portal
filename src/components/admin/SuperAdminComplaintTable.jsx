import toast from "react-hot-toast";

import {
    updateComplaintStatus,
    markComplaintSolved,
} from "../../services/firestoreComplaintService";

export default function SuperAdminComplaintTable({
  complaints,
  refreshComplaints,
}) {
  const handleReview =
    async (id) => {
      try {
        await updateComplaintStatus(
          id,
          "Under Review"
        );

        toast.success(
          "Marked Under Review"
        );

        refreshComplaints();
      } catch (error) {
        toast.error(
          error.message
        );
      }
    };

  const handleSolved =
    async (id) => {
      try {
          markComplaintSolved(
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
    <div className="bg-white rounded-[35px] shadow-lg overflow-hidden">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-50">

            <tr>

              <th className="p-5 text-left">
                Complaint
              </th>

              <th className="p-5 text-left">
                Department
              </th>

              {/*<th className="p-5 text-left">
                Priority
              </th>*/}

              <th className="p-5 text-left">
                Status
              </th>

              <th className="p-5 text-left">
                Ticket
              </th>

              <th className="p-5 text-left">
                Image
              </th>

              <th className="p-5 text-left">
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

                  <td className="p-5">

                    <h3 className="font-semibold">
                      {
                        complaint.title
                      }
                    </h3>

                    <p className="text-sm text-gray-500">
                      {
                        complaint.description
                      }
                    </p>
                  </td>

                  <td className="p-5">
                    {
                      complaint.department
                    }
                  </td>

                 {/*} <td className="p-5">

                    <span
                      className={`px-4 py-2 rounded-full text-sm ${
                        complaint.priority ===
                        "Urgent"
                          ? "bg-red-100 text-red-600"
                          : complaint.priority ===
                            "Medium"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {
                        complaint.priority
                      }
                    </span>
                  </td>*/}

                  <td className="p-5">
                    {
                      complaint.status
                    }
                  </td>

                  <td className="p-5">
                    {
                      complaint.ticketId
                    }
                  </td>

                  <td className="p-5">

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

                  <td className="p-5 flex gap-2">

                    <button
                      onClick={() =>
                        handleReview(
                          complaint.id
                        )
                      }
                      className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl"
                    >
                      Review
                    </button>

                    <button
                      onClick={() =>
                        handleSolved(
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