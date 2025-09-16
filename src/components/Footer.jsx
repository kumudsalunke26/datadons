import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">&copy; 2025 FinTrust. All rights reserved.</p>

        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="/about" className="hover:text-blue-400 transition">About</a>
          <a href="/contact" className="hover:text-blue-400 transition">Contact Us</a>
          <a href="/dashboard" className="hover:text-blue-400 transition">Dashboard</a>
          <a href="/login" className="hover:text-blue-400 transition">Login</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
