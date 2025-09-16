import { useState } from "react";
import LoanForm from "../components/LoanForm";
import FinancialForm from "../components/FinancialForm";
import PropertyForm from "../components/PropertyForm";
import CreditForm from "../components/CreditForm";

export default function Application() {
  const [step, setStep] = useState(1); // step tracker

  const [formData, setFormData] = useState({
    // demographics (LoanForm)
    gender: "",
    maritalStatus: "",
    dependents: "",
    education: "",
    selfEmployed: "",

    // financial (FinancialForm)
    applicantIncome: "",
    coapplicantIncome: "",

    // loan info
    loanAmount: "",
    loanTerm: "",

    // property (PropertyForm)
    propertyArea: "",
    mortgageDetails: "",

    // credit history (CreditForm)
    creditHistory: "",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit final form
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Final Submitted Data:", formData);
    alert("Application Submitted Successfully ✅");
  };

  // Next and Previous Step
  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <header className="bg-blue-600 text-white py-12 text-center shadow-md">
        <h1 className="text-4xl font-bold mb-2">Start Your Loan Application</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Complete your application in 4 simple steps.
        </p>
      </header>

      {/* Multi-step Form Section */}
      <section className="max-w-3xl mx-auto mt-10 px-6">
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 shadow rounded-xl">
          {step === 1 && (
            <div>
              <LoanForm formData={formData} handleChange={handleChange} />
              <div className="flex justify-end mt-4">
                <button
                  type="button"
                  onClick={nextStep}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  Next →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <FinancialForm formData={formData} handleChange={handleChange} />
              <div className="flex justify-between mt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-500"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  Next →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <PropertyForm formData={formData} handleChange={handleChange} />
              <div className="flex justify-between mt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-500"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  Next →
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <CreditForm formData={formData} handleChange={handleChange} />
              <div className="flex justify-between mt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-500"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
                >
                  Submit Application ✅
                </button>
              </div>
            </div>
          )}
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center mt-12">
        <p>© {new Date().getFullYear()} Smart Loan Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}
