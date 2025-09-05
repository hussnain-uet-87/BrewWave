import React from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="h-[92vh] flex flex-col md:flex-row  text-[#2C1B12]">
      {/* Left Side - App Download */}
      <div className="flex-1 flex flex-col justify-center items-start px-8 md:px-16 py-12">
        <h2 className="text-4xl font-bold mb-4">Download BrewWave App</h2>
        <p className="mb-6 text-lg max-w-md">
          Order your favorite iced coffee blends anytime, anywhere. Stay refreshed 
          with just a tap — BrewWave brings the café to your pocket.
        </p>

        <div id="contact" className="flex  gap-4">
          <a
            href="#"
            className="flex items-center gap-2 bg-[#2C1B12] text-[#F5F1EE] px-5 py-3 rounded-xl shadow hover:bg-[#3b2720] transition"
          >
            <FaApple className="text-2xl" /> App Store
          </a>
          <a
            href="#"
            className="flex items-center gap-2 bg-[#D7BFAE] text-[#2C1B12] px-5 py-3 rounded-xl shadow hover:bg-[#c5a995] transition"
          >
            <FaGooglePlay className="text-2xl" /> Google Play
          </a>
        </div>
      </div>

      {/* Right Side - Contact Form */}
      <div className="flex-1 bg-[#D7BFAE] flex justify-center items-center px-8 md:px-16 py-12">
        <form className="w-full max-w-md bg-[#FAF3E0] text-[#2C1B12] shadow-lg rounded-2xl p-6 space-y-4">
          <h3 className="text-2xl font-semibold text-[#2C1B12] mb-2">Send us a Message</h3>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#2C1B12]"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#2C1B12]"
          />
          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#2C1B12]"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-[#2C1B12] text-[#FAF3E0] font-medium py-2 rounded-lg hover:bg-[#3b2720] transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
