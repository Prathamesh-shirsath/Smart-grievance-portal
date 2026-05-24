import Navbar from "../../components/common/Navbar";

import {
  useState,
} from "react";

import {
  Search,
  Ticket,
  CircleCheckBig,
  Clock3,
  LoaderCircle,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  getComplaintByTicket,
} from "../../services/firestoreComplaintService";

export default function TrackComplaint() {
  const [ticketId, setTicketId] =
    useState("");

  const [complaint, setComplaint] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const handleTrack =
    async () => {
      if (
        !ticketId
      ) {
        toast.error(
          "Enter ticket ID"
        );
        return;
      }

      try {
        setLoading(true);

        const data =
          await getComplaintByTicket(
            ticketId
          );

        if (
          !data
        ) {
          toast.error(
            "Complaint not found"
          );

          setComplaint(
            null
          );

          return;
        }

        setComplaint(
          data
        );
      } catch (error) {
        toast.error(
          error.message
        );
      } finally {
        setLoading(false);
      }
    };

  const getProgressWidth =
    () => {
      if (
        !complaint
      )
        return "0%";

      switch (
        complaint.status
      ) {
        case "Pending":
          return "20%";

        case "Under Review":
          return "65%";

        case "Solved":
          return "100%";

        default:
          return "0%";
      }
    };

  return (
    <div className="bg-background min-h-screen">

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
              Enter your ticket ID
              to track complaint
              status.
            </p>
          </div>

          {/* Search */}
          <div className="glass-card rounded-[40px] p-8 shadow-xl">

            <div className="flex flex-col md:flex-row gap-4">

              <input
                type="text"
                placeholder="Enter Ticket ID (CMP2026-1001)"
                value={
                  ticketId
                }
                onChange={(
                  e
                ) =>
                  setTicketId(
                    e.target
                      .value
                  )
                }
                className="flex-1 border border-gray-300 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-primary"
              />

              <button
                onClick={
                  handleTrack
                }
                disabled={
                  loading
                }
                className="bg-primary hover:bg-blue-700 transition duration-300 text-white px-8 py-5 rounded-2xl flex items-center justify-center gap-2 shadow-lg"
              >

                <Search size={20} />

                {loading
                  ? "Searching..."
                  : "Track"}
              </button>
            </div>
          </div>

          {/* Result */}
          {complaint && (
            <div className="mt-12 bg-white rounded-[40px] shadow-lg border border-gray-100 overflow-hidden">

              {/* Header */}
              <div className="bg-gradient-to-r from-primary to-blue-600 p-8 text-white">

                <div className="flex flex-col md:flex-row justify-between gap-5">

                  <div>
                    <p className="text-sm opacity-80">
                      Ticket ID
                    </p>

                    <h2 className="text-2xl font-bold mt-1">
                      {
                        complaint.ticketId
                      }
                    </h2>
                  </div>

                  <span
                    className={`px-5 py-3 rounded-full font-medium bg-white ${
                      complaint.status ===
                      "Pending"
                        ? "text-orange-600"
                        : complaint.status ===
                          "Under Review"
                        ? "text-blue-600"
                        : "text-green-600"
                    }`}
                  >
                    {
                      complaint.status
                    }
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-8">

                <div className="grid md:grid-cols-2 gap-6">

                  <InfoCard
                    title="Complaint Title"
                    value={
                      complaint.title
                    }
                  />

                  <InfoCard
                    title="Department"
                    value={
                      complaint.department
                    }
                  />

                  <InfoCard
                    title="Description"
                    value={
                      complaint.description
                    }
                  />

                  <InfoCard
                    title="Status"
                    value={
                      complaint.status
                    }
                  />
                  {complaint.adminRemark && (
                    <div className="md:col-span-2 bg-green-50 border border-green-200 rounded-3xl p-6">

                      <h3 className="font-bold text-green-700 text-lg mb-2">
                        Admin Remark
                      </h3>

                      <p className="text-gray-700 leading-7">
                        {
                          complaint.adminRemark
                        }
                      </p>
                    </div>
                  )}
                </div>

                {/* Image */}
                {complaint.imageUrl && (
                  <div className="mt-8">

                    <h3 className="font-semibold mb-4">
                      Uploaded Image
                    </h3>

                    <img
                      src={
                        complaint.imageUrl
                      }
                      alt="complaint"
                      className="rounded-3xl border w-60"
                    />
                  </div>
                )}

                {/* Progress */}
                <div className="mt-12">

                  <h3 className="font-semibold text-xl mb-8">
                    Complaint Progress
                  </h3>

                  <div className="relative flex justify-between items-center">

                    <div className="absolute top-5 left-0 w-full h-1 bg-gray-200 -z-10" />

                    <div
                      className="absolute top-5 left-0 h-1 bg-primary -z-10 transition-all duration-500"
                      style={{
                        width:
                          getProgressWidth(),
                      }}
                    />

                    <Step
                      active
                      label="Submitted"
                      icon={
                        <CircleCheckBig />
                      }
                    />

                    <Step
                      active={
                        complaint.status !==
                        "Pending"
                      }
                      label="Under Review"
                      icon={
                        <LoaderCircle />
                      }
                    />

                    <Step
                      active={
                        complaint.status ===
                        "Solved"
                      }
                      label="Solved"
                      icon={
                        <Clock3 />
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function InfoCard({
  title,
  value,
}) {
  return (
    <div className="bg-gray-50 rounded-3xl p-6">

      <p className="text-gray-500 text-sm">
        {title}
      </p>

      <h3 className="font-semibold text-lg mt-2">
        {value}
      </h3>
    </div>
  );
}

function Step({
  active,
  label,
  icon,
}) {
  return (
    <div className="text-center">

      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto ${
          active
            ? "bg-primary text-white"
            : "bg-gray-300 text-gray-600"
        }`}
      >
        {icon}
      </div>

      <p className="mt-3">
        {label}
      </p>
    </div>
  );
}

