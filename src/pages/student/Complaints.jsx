import { useEffect, useState } from "react";

import Navbar from "../../components/common/Navbar";

import {
  getAllComplaints,
} from "../../services/firestoreComplaintService";

export default function Complaints() {
  const [complaints, setComplaints] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [filter, setFilter] =
    useState("All");

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    fetchComplaints();
  }, []);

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

  // Filter Logic
  const filteredComplaints =
    complaints.filter(
      (complaint) => {
        const matchesStatus =
          filter === "All"
            ? true
            : complaint.status ===
            filter;

        const matchesSearch =
          complaint.title
            .toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          complaint.description
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        return (
          matchesStatus &&
          matchesSearch
        );
      }
    );

  return (
    <div className="bg-[#F8FAFC] min-h-screen">

      <Navbar />

      <section className="custom-container py-14">

        {/* Heading */}
        <div className="mb-10 text-center">

          <h1 className="text-5xl font-bold text-gray-900">
            Complaints
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Track public grievance
            activity and issue
            resolution updates.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">

          <input
            type="text"
            placeholder="Search complaints..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="w-full bg-white border border-gray-200 rounded-[24px] p-5 outline-none focus:ring-2 focus:ring-primary shadow-sm"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-10">

          {[
            "All",
            "Pending",
            "Under Review",
            "Solved",
          ].map(
            (item) => (
              <button
                key={item}
                onClick={() =>
                  setFilter(
                    item
                  )
                }
                className={`px-6 py-3 rounded-2xl transition duration-300 ${filter ===
                    item
                    ? "bg-primary text-white shadow-lg"
                    : "bg-white border border-gray-300 hover:shadow"
                  }`}
              >
                {item}
              </button>
            )
          )}
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center py-20 text-lg">
            Loading complaints...
          </div>
        ) : filteredComplaints.length ===
          0 ? (
          // Empty State
          <div className="bg-white rounded-[40px] p-16 shadow text-center">

            <img
              src="https://illustrations.popsy.co/gray/taking-notes.svg"
              alt=""
              className="w-60 mx-auto mb-5"
            />

            <h2 className="text-3xl font-bold">
              No complaints found
            </h2>

            <p className="text-gray-500 mt-3">
              Try changing filters
              or search terms.
            </p>
          </div>
        ) : (
          // Complaint Cards
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredComplaints.map(
              (
                complaint
              ) => (
                <div
                  key={
                    complaint.id
                  }
                  className="bg-white rounded-[35px] p-6 shadow hover:shadow-xl transition duration-300"
                >

                  {/* Header */}
                  <div className="flex justify-between items-start mb-4">

                    <h3 className="font-bold text-lg text-gray-900">
                      {
                        complaint.title
                      }
                    </h3>

                    <span
                      className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${complaint.status ===
                          "Solved"
                          ? "bg-green-100 text-green-700"
                          : complaint.status ===
                            "Under Review"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                    >
                      {
                        complaint.status
                      }
                    </span>
                  </div>

                  {/* Description */}
                  {/* Complaint Image */}
                  {complaint.imageUrl && (
                    <img
                      src={complaint.imageUrl}
                      alt="complaint"
                      className="w-full h-56 object-cover rounded-[24px] mb-4"
                    />
                  )}

                  {/* Description */}
                  <p className="text-gray-500 line-clamp-3 text-sm">
                    {complaint.description}
                  </p>

                  {/* Footer */}
                  <div className="mt-6 border-t pt-4 flex justify-between items-center text-sm text-gray-500">

                    <span className="bg-gray-100 px-4 py-2 rounded-xl">
                      {
                        complaint.department
                      }
                    </span>

                    <span className="font-medium">
                      {
                        complaint.ticketId
                      }
                    </span>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </section>
    </div>
  );
}