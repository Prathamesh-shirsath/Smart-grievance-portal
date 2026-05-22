import { useState } from "react";
import { ShieldCheck, Lock } from "lucide-react";

export default function Login() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">

      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-[350px] h-[350px] bg-blue-200 rounded-full blur-[120px] opacity-30" />

      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-blue-100 rounded-full blur-[120px] opacity-30" />

      {/* Card */}
      <div className="glass-card w-full max-w-md rounded-[40px] p-10 relative z-10">

        {/* Logo */}
        <div className="flex justify-center mb-8">

          <div className="bg-primary text-white p-5 rounded-[30px] shadow-xl">
            <ShieldCheck size={40} />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-10">

          <h1 className="text-4xl font-bold text-gray-900">
            Admin Login
          </h1>

          <p className="text-gray-500 mt-3">
            Smart Anonymous Grievance
            Portal
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6">

          {/* Email */}
          <div>
            <label className="block mb-3 font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              className="w-full border border-gray-300 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-3 font-medium text-gray-700">
              Password
            </label>

            <div className="relative">

              <Lock
                className="absolute right-5 top-5 text-gray-400"
                size={20}
              />

              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                className="w-full border border-gray-300 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Button */}
          <button className="w-full bg-primary hover:bg-blue-700 text-white py-5 rounded-3xl text-lg font-semibold shadow-xl transition duration-300">

            Login to Dashboard
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-8">
          Authorized access only.
        </p>
      </div>
    </div>
  );
}