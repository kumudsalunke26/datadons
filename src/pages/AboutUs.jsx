import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white p-8 shadow rounded-xl space-y-8">
        <h1 className="text-3xl font-bold text-blue-700 text-center">Proposed Solution</h1>

        <p className="text-lg">
          <strong>Credit Scoring System for Rural & MSME borrowers using alternative data</strong> (GST, UPI/digital payments, mobile usage).
        </p>

        <div>
          <h2 className="text-xl font-semibold text-blue-600 mb-2">How it works:</h2>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li>Consent-based data collection via Account Aggregator.</li>
            <li>ML models generate real-time creditworthiness score (0–1000).</li>
            <li>Lender dashboard shows risk profile + loan recommendations.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-blue-600 mb-2">Problem Solved:</h2>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li>Includes new-to-credit borrowers (no bureau history).</li>
            <li>Reduces reliance on moneylenders.</li>
            <li>Boosts lender confidence with data-driven scoring.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-blue-600 mb-2">Innovation & Uniqueness:</h2>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li>Alternative + behavioral data → dynamic, explainable AI models.</li>
            <li>Built for rural & MSME context, aligned with India Stack.</li>
            <li>Transparent scoring (key drivers shown).</li>
          </ul>
        </div>

        <p className="text-gray-600 text-sm text-right">Slide 2 of SIH25126</p>
      </div>
    </div>
  );
};

export default About;
