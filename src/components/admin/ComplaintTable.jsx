export default function ComplaintTable() {
  const complaints = [
    {
      title:
        "Fan Not Working",
      priority:
        "Not Urgent",
      status:
        "Under Review",
      confidence:
        "82%",
      ticket:
        "CMP2026-1001",
    },

    {
      title:
        "Water Leakage",
      priority:
        "Urgent",
      status:
        "Pending",
      confidence:
        "96%",
      ticket:
        "CMP2026-1002",
    },
  ];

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
                AI Confidence
              </th>

              <th className="p-6">
                Ticket ID
              </th>

              <th className="p-6">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>

            {complaints.map(
              (
                complaint,
                index
              ) => (
                <tr
                  key={index}
                  className="border-t"
                >

                  <td className="p-6 font-medium">
                    {
                      complaint.title
                    }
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
                      {
                        complaint.priority
                      }
                    </span>
                  </td>

                  <td className="p-6">

                    <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
                      {
                        complaint.status
                      }
                    </span>
                  </td>

                  <td className="p-6">
                    {
                      complaint.confidence
                    }
                  </td>

                  <td className="p-6">
                    {
                      complaint.ticket
                    }
                  </td>

                  <td className="p-6 flex gap-3">

                    <button className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl">
                      View
                    </button>

                    <button className="bg-green-100 text-green-700 px-4 py-2 rounded-xl">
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