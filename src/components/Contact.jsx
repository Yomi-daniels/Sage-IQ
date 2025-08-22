import React from "react";
import { FiSend, FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Contact = () => {
  return (
    <div id="contact" className="w-full py-16 px-6 md:px-20 bg-n-8 text-white">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Left Side - Contact Info */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Get in Touch</h2>
          <p className="text-gray-300 mb-8">
            Have questions or want to work with us? Fill out the form or reach us
            directly via email, phone, or visit our office.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <FiMail className="text-[#00D2FF] text-2xl" />
              <span>support@sageiq.com</span>
            </div>
            <div className="flex items-center gap-4">
              <FiPhone className="text-[#00D2FF] text-2xl" />
              <span>+234 801 234 5678</span>
            </div>
            <div className="flex items-center gap-4">
              <FiMapPin className="text-[#00D2FF] text-2xl" />
              <span>123 Tech Street, Lagos, Nigeria</span>
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <form className="bg-n-7 p-8 rounded-xl shadow-lg space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-n-6 text-white outline-none focus:ring-2 focus:ring-[#00D2FF]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-n-6 text-white outline-none focus:ring-2 focus:ring-[#00D2FF]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Message</label>
            <textarea
              rows="4"
              placeholder="Write your message..."
              className="w-full p-3 rounded-lg bg-n-6 text-white outline-none focus:ring-2 focus:ring-[#00D2FF]"
            />
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 bg-[#00D2FF] hover:bg-[#00bde6] transition text-white px-6 py-3 rounded-lg font-medium"
          >
            Send Message <FiSend />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
