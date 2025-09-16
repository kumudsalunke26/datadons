// src/pages/PropertyForm.jsx
export default function PropertyForm({ formData, handleChange }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">🏠 Property Information</h2>

      <div className="mb-4">
        <label className="block text-sm mb-1">Property Area</label>
        <input
          type="text"
          name="propertyArea"
          value={formData.propertyArea}
          onChange={handleChange}
          placeholder="Enter property area"
          className="w-full px-4 py-2 border rounded-lg bg-gray-100"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm mb-1">Property/Mortgage Details</label>
        <textarea
          name="propertyDetails"
          value={formData.propertyDetails}
          onChange={handleChange}
          placeholder="Enter property details"
          className="w-full px-4 py-2 border rounded-lg bg-gray-100"
        />
      </div>
    </div>
  );
}
