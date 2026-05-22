import Navbar from "../../components/common/Navbar";
import { useState } from "react";
import {
  Search,
  Ticket,
  CircleCheckBig,
  Clock3,
  LoaderCircle,
} from "lucide-react";

export default function TrackComplaint() {
  const [ticketId, setTicketId] =
    useState("");

  // dummy data
  const complaint = {
    ticketId: "CMP2026-1002",
    title: "Fan Not Working",
    department: "ECE",
    status: "Under Review",
    date: "20 May 2026",
  };

  const statusStyles = {
    Pending:
      "bg-orange-100 text-orange-600",
    "Under Review":
      "bg-blue-100 text-blue-600",
    Solved:
      "bg-green-100 text-green-600",
  };

  return (
    <div className="bg-background min-h-screen">

      {/* Navbar */}
      <Navbar />

      <section className="py-16">

        <div className="custom-container max-w-4xl">

          {/* Heading */}
          <div className="text-center mb-14">

            <div className="flex justify-center mb-5">

              <div className="bg-primary text-white p-5 rounded-[30px] shadow-lg">
                <Ticket size={35} />
              </div>
            </div>

            <h1 className="text-5xl font-bold text-gray-900">
              Track Complaint
            </h1>

            <p className="text-gray-500 mt-4 text-lg">
              Enter your ticket ID to
              track complaint status.
            </p>
          </div>

          {/* Search Box */}
          <div className="glass-card rounded-[40px] p-8 shadow-xl">

            <div className="flex flex-col md:flex-row gap-4">

              <input
                type="text"
                placeholder="Enter Ticket ID (e.g. CMP2026-1002)"
                value={ticketId}
                onChange={(e) =>
                  setTicketId(
                    e.target.value
                  )
                }
                className="flex-1 border border-gray-300 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-primary"
              />

              <button className="bg-primary hover:bg-blue-700 transition duration-300 text-white px-8 py-5 rounded-2xl flex items-center justify-center gap-2 shadow-lg">

                <Search size={20} />
                Track
              </button>
            </div>
          </div>

          {/* Complaint Result */}
          <div className="mt-12 bg-white rounded-[40px] shadow-lg border border-gray-100 overflow-hidden">

            {/* top section */}
            <div className="bg-gradient-to-r from-primary to-blue-600 p-8 text-white">

              <div className="flex flex-col md:flex-row justify-between gap-5">

                <div>
                  <p className="text-sm opacity-80">
                    Ticket ID
                  </p>

                  <h2 className="text-2xl font-bold mt-1">
                    {complaint.ticketId}
                  </h2>
                </div>

                <div>

                  <span
                    className={`px-5 py-3 rounded-full font-medium bg-white ${statusStyles[complaint.status]}`}
                  >
                    {complaint.status}
                  </span>
                </div>
              </div>
            </div>

            {/* details */}
            <div className="p-8">

              <div className="grid md:grid-cols-2 gap-6">

                <div className="bg-gray-50 rounded-3xl p-6">

                  <p className="text-gray-500 text-sm">
                    Complaint Title
                  </p>

                  <h3 className="font-semibold text-xl mt-2">
                    {complaint.title}
                  </h3>
                </div>

                <div className="bg-gray-50 rounded-3xl p-6">

                  <p className="text-gray-500 text-sm">
                    Department
                  </p>

                  <h3 className="font-semibold text-xl mt-2">
                    {complaint.department}
                  </h3>
                </div>

                <div className="bg-gray-50 rounded-3xl p-6">

                  <p className="text-gray-500 text-sm">
                    Submitted Date
                  </p>

                  <h3 className="font-semibold text-xl mt-2">
                    {complaint.date}
                  </h3>
                </div>

                <div className="bg-gray-50 rounded-3xl p-6">

                  <p className="text-gray-500 text-sm">
                    Current Status
                  </p>

                  <h3 className="font-semibold text-xl mt-2">
                    {complaint.status}
                  </h3>
                </div>
              </div>

              {/* Progress Tracker */}
              <div className="mt-12">

                <h3 className="font-semibold text-xl mb-8">
                  Complaint Progress
                </h3>

                <div className="flex justify-between items-center relative">

                  {/* line */}
                  <div className="absolute top-5 left-0 w-full h-1 bg-gray-200 -z-10" />

                  <div className="absolute top-5 left-0 w-[65%] h-1 bg-primary -z-10" />

                  {/* Step 1 */}
                  <div className="text-center">

                    <div className="bg-success text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto shadow-lg">
                      <CircleCheckBig size={20} />
                    </div>

                    <p className="mt-3 font-medium">
                      Submitted
                    </p>
                  </div>

                  {/* Step 2 */}
                  <div className="text-center">

                    <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto shadow-lg">
                      <LoaderCircle size={20} />
                    </div>

                    <p className="mt-3 font-medium">
                      Under Review
                    </p>
                  </div>

                  {/* Step 3 */}
                  <div className="text-center">

                    <div className="bg-gray-300 text-gray-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                      <Clock3 size={20} />
                    </div>

                    <p className="mt-3 text-gray-500">
                      Solved
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Empty State */}
          <div className="mt-14 text-center text-gray-400">
            Enter a valid ticket ID to
            check complaint progress.
          </div>
        </div>
      </section>
    </div>
  );
}