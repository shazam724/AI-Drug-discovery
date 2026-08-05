import React from "react";

export default function AIAnalysis() {
  return (
    <div className="bg-[#181818] rounded-2xl p-6 border border-gray-700">

      <h2 className="text-2xl font-bold mb-6">
        AI Analysis
      </h2>

      <div className="space-y-4">

        <div>
          <p className="text-gray-400">Drug Score</p>
          <h1 className="text-4xl font-bold text-green-400">8.7</h1>
        </div>

        <div>
          <p className="text-gray-400">Confidence</p>
          <h1 className="text-3xl font-bold text-blue-400">92%</h1>
        </div>

        <div>
          <p className="text-gray-400">Prediction</p>
          <span className="bg-green-600 px-3 py-1 rounded-lg">
            Drug-like
          </span>
        </div>

      </div>

    </div>
  );
}