import { useState } from "react";
import {
  ShieldCheck,
  Lock,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { loginAdmin } from "../../services/authService";

export default function Login() {
  const navigate =
    useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleLogin =
    async (e) => {
      e.preventDefault();

      try {
        setLoading(true);

        const admin =
          await loginAdmin(
            email,
            password
          );

        toast.success(
          "Login Successful"
        );

        // Save admin data
        localStorage.setItem(
          "adminData",
          JSON.stringify(admin)
        );

        // Redirect based on role
        if (
          admin.role ===
          "super_admin"
        ) {
          navigate(
            "/super-admin/dashboard"
          );
        } else {
          navigate(
            "/admin/dashboard"
          );
        }
      } catch (error) {
        toast.error(
          error.message ||
            "Login Failed"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">

      <div className="glass-card w-full max-w-md rounded-[40px] p-10 shadow-xl">

        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="bg-primary text-white p-5 rounded-[30px] shadow-xl">
            <ShieldCheck size={40} />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold">
            Admin Login
          </h1>

          <p className="text-gray-500 mt-3">
            Smart Anonymous
            Grievance Portal
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleLogin}
          autoComplete="off"
          className="space-y-6"
        >
          {/* Email */}
          <input
            type="email"
            name="admin-email"
            autoComplete="new-password"
            placeholder="Enter email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full border border-gray-300 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-primary"
          />

          {/* Password */}
          <input
            type="password"
            name="admin-password"
            autoComplete="new-password"
            placeholder="Enter password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full border border-gray-300 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-primary"
          />

          {/* Button */}
          <button
            disabled={loading}
            className="w-full bg-primary hover:bg-blue-700 text-white py-5 rounded-3xl text-lg font-semibold shadow-xl transition duration-300"
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}