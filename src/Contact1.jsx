import React, { useState } from 'react';
import { Mail, Phone, MessageCircle, Send } from 'lucide-react';

export default function Contact1() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // TODO: handle actual submission logic (API call / email service)
  };

  return (
    <div className="relative w-full bg-white text-black overflow-hidden py-20 px-6 sm:px-12 lg:px-20 flex items-center justify-center font-light">
      <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
        
        {/* Left Side - Contact Info */}
        <div className="space-y-10">
          <div>
            <h1 className="text-4xl md:text-5xl font-light tracking-wide mb-4">
              Contact Us
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              Let’s talk about your project. Send us a message and we’ll get back
              to you within one business day.
            </p>
          </div>

          <div className="space-y-6">
            {/* Email */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-black text-[#ef4444] rounded-full flex items-center justify-center shadow-md">
                <Mail className="w-5 h-5" />
              </div>
              <p className="text-gray-900">info@kjcsecurity.com</p>
            </div>

            {/* Phone */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-black text-[#ef4444] rounded-full flex items-center justify-center shadow-md">
                <Phone className="w-5 h-5" />
              </div>
              <p className="text-gray-900">+91 7413975172</p>
            </div>

            {/* LinkedIn */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-black text-[#ef4444] rounded-full flex items-center justify-center shadow-md">
                <MessageCircle className="w-5 h-5" />
              </div>
              <p className="text-gray-900">LinkedIn</p>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200">
            <p className="text-gray-700 mb-1">Already with KJC?</p>
            <p className="text-sm text-gray-500">
              Chat with us on live chat and get an instant reply.
            </p>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="bg-white rounded-2xl shadow-xl p-10 border border-gray-100">
          <div className="flex items-center space-x-2 mb-8">
            <div className="w-3 h-3 bg-[#ef4444] rounded-full"></div>
            <h2 className="text-2xl font-light">Send us a message</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ef4444] transition"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ef4444] transition"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={5}
                placeholder="Your message..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ef4444] transition resize-none"
              ></textarea>
            </div>

            {/* Privacy Notice */}
            <div className="text-xs text-gray-500 leading-relaxed space-y-2">
              <p>
                By submitting this form, you agree to the processing of your data
                in accordance with KJC’s{' '}
                <span className="text-[#ef4444] underline cursor-pointer">Privacy Policy</span>.
              </p>
              <p>
                You also agree to receive updates about our services, events, and promotions. 
                You can unsubscribe anytime.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-[#ef4444] hover:bg-black text-white px-8 py-3 rounded-lg transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Send className="w-4 h-4" />
              <span>Submit</span>
            </button>
          </form>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-[#ef4444] rounded-full opacity-20 blur-2xl"></div>
      <div className="absolute bottom-20 left-20 w-24 h-24 bg-black rounded-full opacity-10 blur-xl"></div>
      <div className="absolute top-1/2 right-10 w-16 h-16 bg-[#ef4444] rounded-full opacity-10 blur-md"></div>
    </div>
  );
}
