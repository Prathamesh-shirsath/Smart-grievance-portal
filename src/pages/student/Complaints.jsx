import Navbar from "../../components/common/Navbar";
import ComplaintCard from "../../components/student/ComplaintCard";
import { complaints } from "../../data/complaints";

import { Search, Filter } from "lucide-react";
import { useState } from "react";

export default function Complaints() {
  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("All");

  // filter logic
  const filteredComplaints =
    complaints.filter((complaint) => {
      const matchesSearch =
        complaint.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesFilter =
        filter === "All"
          ? true
          : complaint.status === filter;

      return (
        matchesSearch &&
        matchesFilter
      );
    });

  return (
    <div className="bg-background min-h-screen">

      <Navbar />

      <section className="py-16">

        <div className="custom-container">

          {/* Heading */}
          <div className="text-center mb-14">

            <h1 className="text-5xl font-bold text-gray-900">
              Complaint List
            </h1>

            <p className="text-gray-500 mt-4 text-lg">
              View recently reported
              complaints and their
              progress.
            </p>
          </div>

          {/* Search + Filter */}
          <div className="glass-card rounded-[35px] p-6 mb-10">

            <div className="flex flex-col lg:flex-row gap-5 items-center justify-between">

              {/* Search */}
              <div className="relative w-full lg:w-[420px]">

                <Search
                  className="absolute left-5 top-5 text-gray-400"
                  size={20}
                />

                <input
                  type="text"
                  placeholder="Search complaints..."
                  value={search}
                  onChange={(e) =>
                    setSearch(
                      e.target.value
                    )
                  }
                  className="w-full border border-gray-300 rounded-2xl py-4 pl-14 pr-5 outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Filters */}
              <div className="flex gap-3 flex-wrap">

                {[
                  "All",
                  "Pending",
                  "Under Review",
                  "Solved",
                ].map((status) => (
                  <button
                    key={status}
                    onClick={() =>
                      setFilter(status)
                    }
                    className={`px-5 py-3 rounded-full font-medium transition duration-300 ${
                      filter === status
                        ? "bg-primary text-white shadow-lg"
                        : "bg-white border border-gray-300 hover:shadow-md"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="flex items-center gap-2 mb-8 text-gray-500">

            <Filter size={18} />

            <p>
              Showing{" "}
              <span className="font-semibold text-black">
                {
                  filteredComplaints.length
                }
              </span>{" "}
              complaints
            </p>
          </div>

          {/* Complaint Grid */}
          {filteredComplaints.length >
          0 ? (
            <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">

              {filteredComplaints.map(
                (complaint) => (
                  <ComplaintCard
                    key={
                      complaint.id
                    }
                    complaint={
                      complaint
                    }
                  />
                )
              )}
            </div>
          ) : (
            <div className="bg-white rounded-[40px] shadow-lg p-16 text-center border border-gray-100">

              <img
                src="https://cdn-icons-png.flaticon.com/512/7486/7486740.png"
                alt="No complaints"
                className="w-40 mx-auto mb-6"
              />

              <h2 className="text-3xl font-bold text-gray-800">
                No complaints found
              </h2>

              <p className="text-gray-500 mt-4">
                Try changing search
                or filter options.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}