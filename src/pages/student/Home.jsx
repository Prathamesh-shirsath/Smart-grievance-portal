import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import Navbar from "../../components/common/Navbar";

import {
  getRecentComplaints,
} from "../../services/firestoreComplaintService";

export default function Home() {
  const [complaints, setComplaints] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints =
    async () => {
      try {
        const data =
          await getRecentComplaints();

        setComplaints(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="bg-[#F8FAFC] min-h-screen">

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="custom-container py-16">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div>

            <span className="bg-blue-100 text-primary px-5 py-2 rounded-full text-sm font-medium">
              100% Anonymous
            </span>

            <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight text-gray-900">
              Your Voice Matters —
              <span className="text-primary">
                {" "}
                Report Issues
              </span>{" "}
              Anonymously
            </h1>

            <p className="text-gray-500 text-lg mt-6 leading-8">
              Raise complaints safely
              without revealing your
              identity. Faster
              department-based issue
              resolution.
            </p>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 mt-10">

              <Link
                to="/add-complaint"
                className="bg-primary hover:bg-blue-700 text-white px-8 py-4 rounded-2xl shadow-xl transition duration-300 flex items-center gap-2"
              >
                List Complaint
                <ArrowRight
                  size={18}
                />
              </Link>

              <Link
                to="/track"
                className="bg-white border border-gray-300 hover:shadow-lg px-8 py-4 rounded-2xl transition duration-300"
              >
                Track Complaint
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 mt-10">

              <span className="bg-white shadow px-5 py-3 rounded-2xl text-sm">
                🔒 Safe Reporting
              </span>

              <span className="bg-white shadow px-5 py-3 rounded-2xl text-sm">
                🏢 Department Based
              </span>

              <span className="bg-white shadow px-5 py-3 rounded-2xl text-sm">
                🙈 Anonymous
              </span>
            </div>
          </div>

          {/* Right */}
          <div className="flex justify-center">

            <img
              src="https://illustrations.popsy.co/blue/digital-nomad.svg"
              alt="illustration"
              className="w-full max-w-lg"
            />
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="custom-container pb-14">

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-[35px] p-8 shadow hover:shadow-xl transition">

            <h3 className="text-gray-500">
              Total Complaints
            </h3>

            <h2 className="text-4xl font-bold mt-3">
              {
                complaints.length
              }
            </h2>
          </div>

          <div className="bg-white rounded-[35px] p-8 shadow hover:shadow-xl transition">

            <h3 className="text-gray-500">
              Under Review
            </h3>

            <h2 className="text-4xl font-bold mt-3 text-blue-600">
              {
                complaints.filter(
                  (
                    c
                  ) =>
                    c.status ===
                    "Under Review"
                ).length
              }
            </h2>
          </div>

          <div className="bg-white rounded-[35px] p-8 shadow hover:shadow-xl transition">

            <h3 className="text-gray-500">
              Solved Complaints
            </h3>

            <h2 className="text-4xl font-bold mt-3 text-green-600">
              {
                complaints.filter(
                  (
                    c
                  ) =>
                    c.status ===
                    "Solved"
                ).length
              }
            </h2>
          </div>
        </div>
      </section>

      {/* Recent Complaints */}
      <section className="custom-container pb-20">

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-3xl font-bold">
            Recent Complaints
          </h2>

          <Link
            to="/complaints"
            className="text-primary font-medium"
          >
            View All →
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-20">
            Loading complaints...
          </div>
        ) : complaints.length ===
          0 ? (
          <div className="bg-white rounded-[35px] p-14 text-center shadow">

            <img
              src="https://illustrations.popsy.co/gray/taking-notes.svg"
              alt=""
              className="w-60 mx-auto mb-5"
            />

            <h3 className="text-2xl font-bold">
              No complaints available
              yet
            </h3>

            <p className="text-gray-500 mt-2">
              Be the first to report
              an issue.
            </p>

            <Link
              to="/add-complaint"
              className="inline-block mt-6 bg-primary text-white px-8 py-4 rounded-2xl"
            >
              Report Complaint
            </Link>
          </div>
        ) : (
          

                <div className="max-w-3xl mx-auto space-y-8">

                  {complaints.map(
                    (complaint) => (
                      <div
                        key={complaint.id}
                        className="bg-white rounded-[35px] shadow-lg overflow-hidden border border-gray-100"
                      >

                        {/* Image */}
                        {complaint.imageUrl && (
                          <img
                            src={
                              complaint.imageUrl
                            }
                            alt="complaint"
                            className="w-full h-[380px] object-cover"
                          />
                        )}

                        {/* Content */}
                        <div className="p-6">

                          {/* Header */}
                          <div className="flex justify-between items-start">

                            <div>
                              <h2 className="text-2xl font-bold">
                                {
                                  complaint.title
                                }
                              </h2>

                              <p className="text-sm text-gray-500 mt-1">
                                Department:
                                {" "}
                                {
                                  complaint.department
                                }
                              </p>
                            </div>

                            <span
                              className={`px-4 py-2 rounded-full text-sm ${complaint.status ===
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
                          <p className="text-gray-600 mt-5 leading-7">
                            {
                              complaint.description
                            }
                          </p>

                          {/* Admin Remark */}
                          {complaint.adminRemark && (
                            <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mt-5">

                              <h3 className="font-semibold text-green-700">
                                Admin Remark
                              </h3>

                              <p className="text-gray-700 mt-2">
                                {
                                  complaint.adminRemark
                                }
                              </p>
                            </div>
                          )}

                          {/* Footer */}
                          <div className="flex justify-between mt-6 text-sm text-gray-400 border-t pt-4">

                            <span>
                              🎫 Ticket:
                              {" "}
                              {
                                complaint.ticketId
                              }
                            </span>

                            <span>
                              {
                                complaint.createdAt
                                  ?.toDate?.()
                                  ?.toLocaleDateString()
                              }
                            </span>
                          </div>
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