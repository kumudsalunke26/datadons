// src/pages/CreditForm.jsx
export default function CreditForm({ formData, handleChange }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">📄 Credit History</h2>

      <div className="mb-4">
        <label className="block text-sm mb-1">Credit History</label>
        <select
          name="creditHistory"
          value={formData.creditHistory}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg bg-gray-100"
        >
          <option value="">Select credit history</option>
          <option value="Good">Good</option>
          <option value="Average">Average</option>
          <option value="Poor">Poor</option>
        </select>
      </div>
    </div>
  );
}
