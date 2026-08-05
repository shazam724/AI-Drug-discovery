import React from "react";
import {
  FaHome,
  FaFlask,
  FaSearch,
  FaChartBar,
  FaFileAlt,
  FaInfoCircle,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#111111] border-r border-gray-800">

      <div className="p-6">

        <h2 className="text-2xl font-bold text-blue-500 mb-8">
          Navigation
        </h2>

        <div className="space-y-3">

          <button className="flex items-center gap-3 w-full p-3 rounded-xl bg-blue-600">
            <FaHome />
            Dashboard
          </button>

          <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-800">
            <FaFlask />
            Prediction
          </button>

          <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-800">
            <FaSearch />
            Similarity
          </button>

          <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-800">
            <FaChartBar />
            Analytics
          </button>

          <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-800">
            <FaFileAlt />
            Reports
          </button>

          <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-800">
            <FaInfoCircle />
            About
          </button>

        </div>

      </div>
    </aside>
  );
}