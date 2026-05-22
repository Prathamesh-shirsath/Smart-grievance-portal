import Navbar from "../../components/common/Navbar";
import StatsCard from "../../components/common/StatsCard";
import ComplaintCard from "../../components/student/ComplaintCard";
import { complaints } from "../../data/complaints";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Shield,
  FileText,
  CircleCheckBig,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-background min-h-screen">

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">

        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-200 rounded-full blur-[120px] opacity-30" />

        <div className="absolute top-20 right-0 w-[300px] h-[300px] bg-blue-100 rounded-full blur-[100px] opacity-30" />

        <div className="custom-container py-20 grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3 mb-8">

              <span className="bg-white shadow-sm border border-gray-200 px-4 py-2 rounded-full text-sm flex items-center gap-2">
                <Shield
                  size={16}
                  className="text-primary"
                />
                100% Anonymous
              </span>

              <span className="bg-white shadow-sm border border-gray-200 px-4 py-2 rounded-full text-sm">
                Safe Reporting
              </span>

              <span className="bg-white shadow-sm border border-gray-200 px-4 py-2 rounded-full text-sm">
                Department Based Resolution
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-gray-900">

              Your Voice Matters —
              <span className="text-primary block mt-2">
                Report Issues
                Anonymously
              </span>
            </h1>

            <p className="text-gray-600 mt-6 text-lg leading-relaxed max-w-xl">
              Submit complaints safely and
              anonymously. Your issue will
              directly reach the concerned
              department for faster
              resolution.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">

              <Link
                to="/add-complaint"
                className="bg-primary hover:bg-blue-700 text-white px-8 py-4 rounded-2xl shadow-xl transition duration-300 flex items-center gap-2"
              >
                List Complaint
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/track"
                className="bg-white border border-gray-300 hover:shadow-lg px-8 py-4 rounded-2xl transition duration-300"
              >
                Track Complaint
              </Link>

              
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative"
          >

            <div className="glass-card rounded-[40px] p-8 relative overflow-hidden">

              <div className="absolute top-0 right-0 bg-primary/10 w-40 h-40 rounded-full blur-3xl" />

              <div className="space-y-5 relative z-10">

                <div className="bg-white rounded-3xl p-5 shadow-sm flex items-center justify-between">

                  <div>
                    <h3 className="font-semibold">
                      Water Leakage Issue
                    </h3>

                    <p className="text-sm text-gray-500">
                      Boys Hostel
                    </p>
                  </div>

                  <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm">
                    Pending
                  </span>
                </div>

                <div className="bg-white rounded-3xl p-5 shadow-sm flex items-center justify-between">

                  <div>
                    <h3 className="font-semibold">
                      Fan Not Working
                    </h3>

                    <p className="text-sm text-gray-500">
                      ECE Department
                    </p>
                  </div>

                  <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm">
                    Under Review
                  </span>
                </div>

                <div className="bg-white rounded-3xl p-5 shadow-sm flex items-center justify-between">

                  <div>
                    <h3 className="font-semibold">
                      Classroom Cleaning
                    </h3>

                    <p className="text-sm text-gray-500">
                      CSE Department
                    </p>
                  </div>

                  <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm">
                    Solved
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="custom-container py-12">
        <div className="grid md:grid-cols-3 gap-6">

          <StatsCard
            title="Total Complaints"
            value="128"
            color="text-primary"
          />

          <StatsCard
            title="Under Review"
            value="42"
            color="text-review"
          />

          <StatsCard
            title="Solved Complaints"
            value="86"
            color="text-success"
          />
        </div>
      </section>

      {/* Recent Complaints */}
      <section className="custom-container py-10">

        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">

          <div>
            <h2 className="text-3xl font-bold">
              Recent Complaints
            </h2>

            <p className="text-gray-500 mt-2">
              Track recent grievance updates.
            </p>
          </div>

          {/* Filters */}
          <div className="flex gap-3 mt-5 md:mt-0 overflow-x-auto">

            <button className="bg-primary text-white px-5 py-2 rounded-full">
              All
            </button>

            <button className="bg-white border border-gray-300 px-5 py-2 rounded-full">
              Pending
            </button>

            <button className="bg-white border border-gray-300 px-5 py-2 rounded-full">
              Under Review
            </button>

            <button className="bg-white border border-gray-300 px-5 py-2 rounded-full">
              Solved
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
          {complaints.map((complaint) => (
            <ComplaintCard
              key={complaint.id}
              complaint={complaint}
            />
          ))}
        </div>
      </section>

      {/* Floating Button */}
      <Link
        to="/add-complaint"
        className="fixed bottom-8 right-8 bg-primary hover:bg-blue-700 shadow-2xl text-white px-6 py-4 rounded-full transition-all duration-300 flex items-center gap-2 z-50"
      >
        <FileText size={20} />
        List Complaint
      </Link>

      {/* Footer */}
      <footer className="mt-20 border-t border-gray-200 bg-white">
        <div className="custom-container py-10 flex flex-col md:flex-row items-center justify-between gap-5">

          <div>
            <h3 className="font-semibold text-lg">
              Smart Anonymous
              Grievance Portal
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Anonymous student privacy protected.
            </p>
          </div>

          <div className="flex items-center gap-2 text-success font-medium">
            <CircleCheckBig size={18} />
            Safe & Anonymous Reporting
          </div>
        </div>
      </footer>
    </div>
  );
}