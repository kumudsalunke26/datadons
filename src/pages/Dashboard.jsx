import React from "react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-white p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Rural Loan Eligibility Dashboard</h1>
          <p className="text-gray-500 text-sm">
            AI/ML-Powered Loan Assessment System
          </p>
        </div>
        {/* <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
          + New Application
        </button> */}
      </div>

      {/* Navigation Tabs */}
      {/* <div className="flex justify-around border-b mb-6 text-sm font-medium">
        <button className="py-2 px-4 border-b-2 border-black">Home</button>
        <button className="py-2 px-4 text-gray-500">Recent Application</button>
        <button className="py-2 px-4 text-gray-500">Dashboard</button>
        <button className="py-2 px-4 text-gray-500">Applications</button>
      </div> */}

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="border rounded-lg p-4 shadow-sm bg-white">
          <p className="text-gray-500">Total Applications</p>
          <h2 className="text-2xl font-bold">6</h2>
          <p className="text-sm text-gray-400">All loan applications</p>
        </div>

        <div className="border rounded-lg p-4 shadow-sm bg-white">
          <p className="text-gray-500">Eligible Applications</p>
          <h2 className="text-2xl font-bold text-green-600">3</h2>
          <p className="text-sm text-gray-400">50.0% approval rate</p>
        </div>

        <div className="border rounded-lg p-4 shadow-sm bg-white">
          <p className="text-gray-500">Not Eligible</p>
          <h2 className="text-2xl font-bold text-red-600">2</h2>
          <p className="text-sm text-gray-400">Rejected applications</p>
        </div>

        <div className="border rounded-lg p-4 shadow-sm bg-white">
          <p className="text-gray-500">Processing</p>
          <h2 className="text-2xl font-bold text-yellow-600">1</h2>
          <p className="text-sm text-gray-400">Under review</p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Risk Distribution */}
        <div className="border rounded-lg p-4 shadow-sm bg-white">
          <p className="text-gray-500 mb-3">Risk Distribution</p>
          <div className="flex gap-3">
            <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-700">
              Low: 2
            </span>
            <span className="px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-700">
              Moderate: 2
            </span>
            <span className="px-3 py-1 rounded-full text-sm bg-red-100 text-red-700">
              High: 2
            </span>
          </div>
          <p className="text-sm text-gray-400 mt-2">Risk assessment breakdown</p>
        </div>

        {/* Average Loan Amount */}
        <div className="border rounded-lg p-4 shadow-sm bg-white">
          <p className="text-gray-500">Average Loan Amount</p>
          <h2 className="text-2xl font-bold mt-2">₹54,167</h2>
          <p className="text-sm text-gray-400">For approved loans</p>
        </div>
      </div>
    </div>
  );
}
