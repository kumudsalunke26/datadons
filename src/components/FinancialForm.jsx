// src/pages/FinancialForm.jsx
export default function FinancialForm({ formData, handleChange }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">💲 Financial Information</h2>

      <div className="mb-4">
        <label className="block text-sm mb-1">Applicant Income</label>
        <input
          type="number"
          name="applicantIncome"
          value={formData.applicantIncome}
          onChange={handleChange}
          placeholder="Enter applicant income"
          className="w-full px-4 py-2 border rounded-lg bg-gray-100"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm mb-1">Co-Applicant Income</label>
        <input
          type="number"
          name="coApplicantIncome"
          value={formData.coApplicantIncome}
          onChange={handleChange}
          placeholder="Enter co-applicant income"
          className="w-full px-4 py-2 border rounded-lg bg-gray-100"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm mb-1">Loan Amount</label>
        <input
          type="number"
          name="loanAmount"
          value={formData.loanAmount}
          onChange={handleChange}
          placeholder="Enter requested loan amount"
          className="w-full px-4 py-2 border rounded-lg bg-gray-100"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm mb-1">Loan Term (months)</label>
        <input
          type="number"
          name="loanTerm"
          value={formData.loanTerm}
          onChange={handleChange}
          placeholder="Enter loan term"
          className="w-full px-4 py-2 border rounded-lg bg-gray-100"
        />
      </div>
    </div>
  );
}
