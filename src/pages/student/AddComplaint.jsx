import Navbar from "../../components/common/Navbar";
import {
  Upload,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useState } from "react";

export default function AddComplaint() {
  const [title, setTitle] = useState("");
  const [department, setDepartment] =
    useState("");

  const [description, setDescription] =
    useState("");

  const departments = [
    "CSE",
    "AIDS",
    "VLSI",
    "ACT",
    "ECE",
    "Electrical",
    "Mechanical",
    "Library",
    "Sport",
    "Canteen",
    "Boys Hostel",
    "Girls Hostel",
  ];

  return (
    <div className="bg-background min-h-screen">

      <Navbar />

      <section className="py-14">

        <div className="custom-container max-w-4xl">

          {/* back button */}
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-600 mb-8 hover:text-primary transition"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>

          {/* heading */}
          <div className="text-center mb-12">

            <h1 className="text-5xl font-bold text-gray-900">
              Report Complaint
            </h1>

            <p className="text-gray-500 mt-4 text-lg">
              Your identity will remain
              completely anonymous.
            </p>
          </div>

          {/* form card */}
          <div className="glass-card rounded-[40px] p-10">

            {/* anonymous notice */}
            <div className="bg-green-50 border border-green-200 rounded-3xl p-5 flex items-center gap-4 mb-10">

              <div className="bg-success text-white p-3 rounded-2xl">
                <ShieldCheck />
              </div>

              <div>
                <h3 className="font-semibold">
                  Anonymous Reporting
                </h3>

                <p className="text-gray-600 text-sm">
                  Your personal identity
                  will never be shown to
                  admins.
                </p>
              </div>
            </div>

            {/* form */}
            <form className="space-y-8">

              {/* complaint title */}
              <div>

                <label className="block mb-3 font-medium text-gray-700">
                  Complaint Title
                </label>

                <input
                  type="text"
                  placeholder="Enter complaint title"
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* department */}
              <div>

                <label className="block mb-3 font-medium text-gray-700">
                  Select Department
                </label>

                <select
                  value={department}
                  onChange={(e) =>
                    setDepartment(
                      e.target.value
                    )
                  }
                  className="w-full border border-gray-300 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">
                    Choose Department
                  </option>

                  {departments.map((dept) => (
                    <option
                      key={dept}
                      value={dept}
                    >
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              {/* description */}
              <div>

                <label className="block mb-3 font-medium text-gray-700">
                  Complaint Description
                </label>

                <textarea
                  rows="6"
                  placeholder="Write detailed complaint..."
                  value={description}
                  onChange={(e) =>
                    setDescription(
                      e.target.value
                    )
                  }
                  className="w-full border border-gray-300 rounded-2xl p-5 outline-none resize-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* upload */}
              <div>

                <label className="block mb-3 font-medium text-gray-700">
                  Upload Image (Optional)
                </label>

                <div className="border-2 border-dashed border-gray-300 rounded-[30px] p-10 text-center hover:border-primary transition duration-300 cursor-pointer">

                  <div className="flex justify-center mb-4">
                    <div className="bg-blue-100 text-primary p-4 rounded-full">
                      <Upload size={30} />
                    </div>
                  </div>

                  <h3 className="font-semibold text-lg">
                    Drag & Drop Image
                  </h3>

                  <p className="text-gray-500 mt-2">
                    or click to browse
                  </p>
                </div>
              </div>

              {/* submit button */}
              <button
                className="w-full bg-primary hover:bg-blue-700 text-white py-5 rounded-3xl text-lg font-semibold shadow-xl transition duration-300"
              >
                Submit Complaint
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}