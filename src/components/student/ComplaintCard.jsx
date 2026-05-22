export default function ComplaintCard({
  complaint,
}) {
  const statusColor = {
    Pending: "bg-orange-100 text-orange-600",
    "Under Review":
      "bg-blue-100 text-blue-600",
    Solved: "bg-green-100 text-green-600",
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 p-6 border border-gray-100">

      <div className="flex justify-between items-start">
        <h2 className="font-semibold text-lg">
          {complaint.title}
        </h2>

        <span
          className={`px-4 py-2 rounded-full text-sm font-medium ${statusColor[complaint.status]}`}
        >
          {complaint.status}
        </span>
      </div>

      <p className="text-gray-500 mt-3 text-sm">
        {complaint.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-4">

        <span className="bg-blue-100 text-blue-700 text-sm px-4 py-2 rounded-full">
          {complaint.department}
        </span>

        <span className="bg-gray-100 text-gray-600 text-sm px-4 py-2 rounded-full">
          {complaint.ticketId}
        </span>
      </div>

      <p className="text-gray-400 text-sm mt-4">
        Submitted on {complaint.date}
      </p>
    </div>
  );
}