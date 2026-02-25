import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isEmployer = location.pathname.startsWith("/employer");

  const handleSwitch = () => {
    if (isEmployer) {
      navigate("/candidate");
    } else {
      navigate("/employer");
    }
    setOpen(false);
  };

  return (
    <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      <h2 className="text-lg font-semibold">
        {isEmployer ? "Employer Dashboard" : "Candidate Dashboard"}
      </h2>

      <div className="relative">
        {/* Profile Circle */}
        <div
          onClick={() => setOpen(!open)}
          className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center cursor-pointer"
        >
          Z
        </div>

       {/* Dropdown */}
{open && (
  <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-fadeIn">

    {/* User Info Section */}
    <div className="px-4 py-3 border-b bg-gray-50">
      <p className="text-sm font-semibold text-gray-800">
        Zayan
      </p>
      <p className="text-xs text-gray-500">
        {isEmployer ? "Employer" : "Candidate"}
      </p>
    </div>

    {/* Switch Role Button */}
    <button
      onClick={handleSwitch}
      className="w-full text-left px-4 py-3 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition flex items-center justify-between"
    >
      <span>
        Switch to {isEmployer ? "Candidate" : "Employer"}
      </span>

      <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
        Role
      </span>
    </button>

  </div>
)}
      </div>
    </header>
  );
}