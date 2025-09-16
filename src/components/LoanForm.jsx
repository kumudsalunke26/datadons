// src/pages/LoanForm.jsx
import { useState } from "react";

export default function LoanForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    state: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="p-6">
      {/* Stepper Tabs */}
      <div className="flex justify-between items-center mb-6 border rounded-lg p-4 bg-white shadow-sm">
        {[
          { label: "Demographics", icon: "👤" },
          { label: "Financial", icon: "💲" },
          { label: "Property", icon: "🏠" },
          { label: "Credit History", icon: "📄" },
        ].map((step, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center text-sm font-medium ${
              idx === 0 ? "text-blue-600" : "text-gray-500"
            }`}
          >
            <div
              className={`w-10 h-10 flex items-center justify-center rounded-full border-2 mb-2 ${
                idx === 0
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-300 bg-gray-100"
              }`}
            >
              {step.icon}
            </div>
            {step.label}
          </div>
        ))}
      </div>

      {/* Form Section */}
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
          👤 Personal Demographics
        </h2>

        {/* Full Name */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm mb-1">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-100"
          />
        </div>

        {/* Age */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm mb-1">Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter your age"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-100"
          />
        </div>

        {/* Location */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm mb-1">
            Location (State)
          </label>
          <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-100"
          >
            <option value="">Select your state</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Delhi">Delhi</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Gujarat">Gujarat</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-6">
          <button className="px-6 py-2 bg-gray-200 text-gray-600 rounded-lg">
            Previous
          </button>
          <button className="px-6 py-2 bg-gray-500 text-white rounded-lg">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}