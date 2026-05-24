import Navbar from "../../components/common/Navbar";
import { classifyComplaint } from "../../utils/classifyComplaint";

import { getPriority } from "../../utils/getPriority";

import {
  predictPriority,
} from "../../ml/priorityModel";


import {
  Upload,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useState } from "react";

import toast from "react-hot-toast";

import { submitComplaint } from "../../services/complaintService";
import { generateTicket } from "../../utils/generateTicket";
import { uploadImage } from "../../services/uploadService";

export default function AddComplaint() {
  const [loading, setLoading] =
    useState(false);

  const [image, setImage] =
    useState(null);

  const [preview, setPreview] =
    useState(null);

  const [showSuccess, setShowSuccess] =
    useState(false);

  const [generatedTicket, setGeneratedTicket] =
    useState("");

  const [formData, setFormData] =
    useState({
      title: "",
      department: "",
      description: "",
    });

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const copyTicket =
    async () => {
      await navigator.clipboard.writeText(
        generatedTicket
      );

      toast.success(
        "Ticket ID Copied"
      );
    };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.department ||
      !formData.description
    ) {
      toast.error(
        "Please fill all fields"
      );
      return;
    }

    try {
      setLoading(true);

      // Generate ticket ID
      const ticketId =
        generateTicket();

      let imageUrl = "";

      // Upload image
      if (image) {
        imageUrl =
          await uploadImage(
            image
          );
      }

      // Auto-classify priority level based on text details via Naive Bayes 
      //const priority = classifyComplaint(formData.description);


      const priority =
        predictPriority(
          `${formData.title}
     ${formData.description}`
        );


      // Save complaint details to your data service layer
      await submitComplaint({
        ...formData,
        ticketId,
        imageUrl,
        priority,
      });

      // Show success modal
      setGeneratedTicket(
        ticketId
      );

      setShowSuccess(true);

      // Reset form
      setFormData({
        title: "",
        department: "",
        description: "",
      });

      setImage(null);
      setPreview(null);
    } catch (error) {
      toast.error(
        error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background min-h-screen">

      {/* Navbar */}
      <Navbar />

      <section className="py-14">

        <div className="custom-container max-w-4xl">

          {/* Back Button */}
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-600 mb-8 hover:text-primary transition"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>

          {/* Heading */}
          <div className="text-center mb-12">

            <h1 className="text-5xl font-bold text-gray-900">
              Report Complaint
            </h1>

            <p className="text-gray-500 mt-4 text-lg">
              Submit complaints safely and anonymously.
            </p>
          </div>

          {/* Form Card */}
          <div className="glass-card rounded-[40px] p-10">

            {/* Anonymous Notice */}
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
                  will never be shown to admins.
                </p>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={
                handleSubmit
              }
              className="space-y-8"
            >

              {/* Title */}
              <div>
                <label className="block mb-3 font-medium text-gray-700">
                  Complaint Title
                </label>

                <input
                  type="text"
                  name="title"
                  placeholder="Enter complaint title"
                  value={
                    formData.title
                  }
                  onChange={
                    handleChange
                  }
                  className="w-full border border-gray-300 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Department */}
              <div>
                <label className="block mb-3 font-medium text-gray-700">
                  Select Department
                </label>

                <select
                  name="department"
                  value={
                    formData.department
                  }
                  onChange={
                    handleChange
                  }
                  className="w-full border border-gray-300 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">
                    Choose Department
                  </option>

                  {departments.map(
                    (dept) => (
                      <option
                        key={dept}
                        value={dept}
                      >
                        {dept}
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block mb-3 font-medium text-gray-700">
                  Complaint Description
                </label>

                <textarea
                  rows="6"
                  name="description"
                  placeholder="Write detailed complaint..."
                  value={
                    formData.description
                  }
                  onChange={
                    handleChange
                  }
                  className="w-full border border-gray-300 rounded-2xl p-5 resize-none outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Upload Image */}
              <div>

                <label className="block mb-3 font-medium">
                  Upload Image (Optional)
                </label>

                <label className="border-2 border-dashed border-gray-300 rounded-[30px] p-10 text-center block cursor-pointer hover:border-primary transition">

                  <Upload
                    className="mx-auto text-primary mb-4"
                    size={35}
                  />

                  <h3 className="font-semibold">
                    Click to Upload Image
                  </h3>

                  <p className="text-gray-500 mt-2">
                    JPG, PNG supported
                  </p>

                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={(e) => {
                      const file =
                        e.target
                          .files[0];

                      if (file) {
                        setImage(
                          file
                        );

                        setPreview(
                          URL.createObjectURL(
                            file
                          )
                        );
                      }
                    }}
                  />

                  {preview && (
                    <div className="mt-5">

                      <img
                        src={
                          preview
                        }
                        alt="preview"
                        className="w-40 h-40 rounded-2xl object-cover mx-auto border"
                      />

                      <p className="mt-3 text-green-600 font-medium">
                        {
                          image?.name
                        }
                      </p>
                    </div>
                  )}
                </label>
              </div>

              {/* Submit Button */}
              <button
                disabled={
                  loading
                }
                className="w-full bg-primary hover:bg-blue-700 text-white py-5 rounded-3xl text-lg font-semibold shadow-xl transition duration-300"
              >
                {loading
                  ? "Submitting..."
                  : "Submit Complaint"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-5">

          <div className="bg-white rounded-[40px] p-10 max-w-md w-full text-center shadow-2xl">

            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">

              <ShieldCheck
                className="text-green-600"
                size={45}
              />
            </div>

            <h2 className="text-3xl font-bold text-gray-900">
              Complaint Submitted
            </h2>

            <p className="text-gray-500 mt-3">
              Save your ticket ID to track complaint progress.
            </p>

            {/* Ticket Card */}
            <div className="bg-blue-50 border border-blue-200 rounded-[30px] p-6 mt-8">

              <p className="text-sm text-gray-500 mb-2">
                Ticket ID
              </p>

              <h3 className="text-3xl font-bold text-primary">
                {
                  generatedTicket
                }
              </h3>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-8">

              <button
                onClick={
                  copyTicket
                }
                className="flex-1 bg-primary hover:bg-blue-700 text-white py-4 rounded-2xl transition"
              >
                Copy Ticket
              </button>

              <Link
                to="/track"
                className="flex-1 border border-gray-300 py-4 rounded-2xl hover:bg-gray-50 transition"
              >
                Track
              </Link>
            </div>

            <button
              onClick={() =>
                setShowSuccess(
                  false
                )
              }
              className="mt-5 text-gray-500 hover:text-black transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}