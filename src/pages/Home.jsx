import React from "react";
import { Link } from "react-router-dom";
// import fintrustLogo from "../assets/fintrust-logo.png";
import bghome1 from "../assets/bghome1.jpg"; // <-- replace with your image path

const Home = () => {
  return (
    <div>
      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center space-x-2">
          {/* <img src={fintrustLogo} alt="FinTrust Logo" className="h-10 w-10" /> */}
          <span className="text-xl font-bold text-red">FinTrust</span>
        </div>

        <div className="space-x-6">
          <Link to="/aboutus" className="hover:text-blue-500">About Us</Link>
          <Link to="/contactus" className="hover:text-blue-500">Contact Us</Link>
          <Link to="/dashboard" className="hover:text-blue-500">Dashboard</Link>
          <Link to="/recent-applications" className="hover:text-blue-500">Recent Applications</Link>
          <Link to="/login" className="hover:text-blue-500">Login</Link>
          <Link to="/signout" className="hover:text-blue-500">Sign Out</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header
  className="relative h-[90vh] flex items-center justify-center text-center bg-cover bg-center"
  style={{ backgroundImage: `url(${bghome1})` }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-transparent z-0"></div>

  {/* Content */}
  <div className="relative z-10 text-center px-6">
    <h1 className="text-5xl font-extrabold mb-4 text-white animate-fade-in-down transition duration-1000 ease-out">
      Welcome to <span className="text-orange-500">FinTrust</span>
    </h1>

    <p className="text-lg max-w-2xl mx-auto mb-6 text-white font-semibold animate-fade-in-up transition duration-1000 delay-300 ease-out">
      Secure and reliable financial solutions at your fingertips.
    </p>

    <Link
      to="/application"
      className="inline-block bg-green-600 text-white font-bold px-8 py-4 rounded-2xl shadow-lg hover:bg-green-700 hover:scale-110 transition transform duration-300 ease-in-out"
    >
      Start New Application
    </Link>
  </div>
</header>




      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center mt-12">
        <p>© {new Date().getFullYear()} FinTrust. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
