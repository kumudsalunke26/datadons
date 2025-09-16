// import React, { useState } from "react";

// const ContactUs = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Contact Form Data:", formData);
//     alert("Message Sent Successfully ✅");
//     setFormData({ name: "", email: "", message: "" });
//   };

//   return (
//     <div className="min-h-screen bg-blue-50 py-12 px-6">
//       <div className="max-w-3xl mx-auto bg-white p-8 shadow rounded-xl space-y-6">
//         <h2 className="text-3xl font-bold text-blue-700 text-center">Contact Us</h2>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             name="name"
//             placeholder="Your Name"
//             value={formData.name}
//             onChange={handleChange}
//             className="w-full p-3 border rounded-lg"
//             required
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Your Email"
//             value={formData.email}
//             onChange={handleChange}
//             className="w-full p-3 border rounded-lg"
//             required
//           />
//           <textarea
//             name="message"
//             placeholder="Your Message"
//             value={formData.message}
//             onChange={handleChange}
//             className="w-full p-3 border rounded-lg"
//             rows="5"
//             required
//           ></textarea>
//           <button
//             type="submit"
//             className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
//           >
//             Send Message
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ContactUs;


import React, { useState } from "react";
import contactus from "../assets/contactus.png"; // ✅ Reuse image

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [result, setResult] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form Data:", formData);
    setResult("Message Sent Successfully ✅");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="w-[90%] md:w-[80%] mx-auto flex flex-col gap-6 p-4">
      {/* Contact Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-20">
        <h1 className="text-white text-3xl font-bold">Contact Us</h1>
        <p className="text-gray-300 text-md mt-4 md:mt-0">
          We are passionate about delivering immersive audio experiences that
          resonate with your heart & mind.
        </p>
      </div>

      {/* Contact Details & Form */}
      <div className="grid md:grid-cols-[2fr_3fr] gap-6 rounded-md overflow-hidden">
        {/* Image Section */}
        <img
          src={contactus}
          alt="Customer Support"
          loading="lazy"
          className="object-contain w-full h-auto md:h-full"
        />

        {/* Form Section */}
        <div className="flex flex-col gap-6 p-4 bg-gray-900 rounded-md">
          <h2 className="text-2xl font-bold text-white">Contact Details</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-md text-gray-200">Email</h3>
              <p className="text-sm text-gray-400">
                Feel free to email us at <strong>ceo@journeystory.in</strong>
                for any inquiries or support.
              </p>
            </div>
            <div>
              <h3 className="text-md text-gray-200">Customer Support</h3>
              <p className="text-sm text-gray-400">
                Call us: <strong>+91 8530975857</strong>
              </p>
            </div>
          </div>

          {/* Form */}
          <form className="flex flex-col gap-4 mt-6" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl text-white bg-transparent border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl text-white bg-transparent border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <textarea
              name="message"
              placeholder="Type your message here..."
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl text-white bg-transparent border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-32"
              rows="5"
              required
            ></textarea>

            <div className="flex justify-end w-full mt-4">
              <button
                type="submit"
                className="bg-blue-800 hover:bg-blue-600 font-semibold text-black w-auto px-6 py-2 rounded-xl"
              >
                Submit
              </button>
            </div>
          </form>

          {result && (
            <span
              className={`text-sm mt-2 ${
                result.includes("Success") ? "text-green-500" : "text-red-500"
              }`}
            >
              {result}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
