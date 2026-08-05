import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-black border-b border-gray-700 h-16 flex items-center justify-between px-8">

      <h1 className="text-3xl font-bold text-white">
        NeoDrug AI
      </h1>

      <div className="flex gap-10 text-gray-300 font-semibold">

        <button className="hover:text-white">
          Dashboard
        </button>

        <button className="hover:text-white">
          Analytics
        </button>

        <button className="hover:text-white">
          Reports
        </button>

      </div>

    </nav>
  );
}