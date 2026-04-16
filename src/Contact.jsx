import React from "react";

const Contact = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between">
      {/* Left Section - Text */}
      <div className="w-full md:w-1/2 text-center md:text-left mb-8 md:mb-0">
        <h2 className="text-4xl md:text-5xl font-extralight text-gray-900 leading-tight">
          PROTECTING TODAY, 
          <span className="block text-red-600 mt-2">SECURING TOMORROW</span>
        </h2>
        <p className="text-gray-600 mt-4 text-base md:text-lg leading-relaxed font-extralight">
          Stay resilient in the face of data breaches and cybercrime.
        </p>
      </div>

      {/* Right Section - Form */}
      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start">
        <h3 className="text-xl md:text-4xl font-extralight text-gray-900 mb-6">Contact Us!</h3>
        <form className="w-full max-w-md space-y-6">
          <div>
            <label className="block text-sm font-extralight text-gray-700">Name*</label>
            <input
              type="text"
              className="mt-1 w-full border-b border-gray-300 focus:outline-none focus:border-red-600 bg-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-extralight text-gray-700">Email*</label>
            <input
              type="email"
              className="mt-1 w-full border-b border-gray-300 focus:outline-none focus:border-red-600 bg-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-extralight text-gray-700">Mobile No*</label>
            <input
              type="tel"
              className="mt-1 w-full border-b border-gray-300 focus:outline-none focus:border-red-600 bg-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-extralight text-gray-700">Company Name</label>
            <input
              type="text"
              className="mt-1 w-full border-b border-gray-300 focus:outline-none focus:border-red-600 bg-transparent"
            />
          </div>
          <button
            type="submit"
            className="mt-6 w-full md:w-auto px-6 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors duration-300 font-extralight"
          >
            Contact Us
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;