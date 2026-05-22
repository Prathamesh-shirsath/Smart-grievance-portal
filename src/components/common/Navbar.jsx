import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
      <div className="custom-container flex items-center justify-between py-4">

        <div className="flex items-center gap-2">
          <div className="bg-primary text-white p-2 rounded-xl">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h1 className="font-bold text-lg">
              Smart Grievance Portal
            </h1>

            <p className="text-xs text-gray-500">
              Anonymous Reporting
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link to="/">Home</Link>
          <Link to="/complaints">Complaints</Link>
          <Link to="/track">Track Ticket</Link>

          
        </div>

        {/*<button className="bg-primary hover:bg-blue-700 transition-all duration-300 text-white px-5 py-3 rounded-2xl shadow-lg">
          + List Complaint
        </button>*/}


        <Link
                to="/admin/login"
                className="bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-2xl shadow-lg transition duration-300 flex items-center gap-2"
              >
                <ShieldCheck size={18} />
                Admin Login
          </Link>
      </div>
    </nav>
  );
}