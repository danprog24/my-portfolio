
import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaPaperPlane, FaGlobe } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="bg-black text-white py-24">

      {/* TOP CONTACT ICONS */}
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 gap-10 text-center mb-20">

        {/* ADDRESS */}
        <div data-aos="fade-up" className="space-y-4">
          <div className="w-24 h-24 mx-auto bg-neutral-900 rounded-full flex items-center justify-center">
            <FaMapMarkerAlt className="text-4xl text-amber-400" />
          </div>
          <h3 className="uppercase font-semibold tracking-wide">Address</h3>
          <p className="text-gray-300 leading-relaxed">
            Onward Estate, Ogo-Oluwa,<br />
            Osun State, Osogbo
          </p>
        </div>

        {/* CONTACT NUMBER */}
        <div data-aos="fade-up" data-aos-delay="100" className="space-y-4">
          <div className="w-24 h-24 mx-auto bg-neutral-900 rounded-full flex items-center justify-center">
            <FaPhoneAlt className="text-4xl text-amber-400" />
          </div>
          <h3 className="uppercase font-semibold tracking-wide">Contact Number</h3>
          <p className="text-gray-300">+234 000 000 0000</p>
        </div>

        {/* EMAIL ADDRESS */}
        <div data-aos="fade-up" data-aos-delay="200" className="space-y-4">
          <div className="w-24 h-24 mx-auto bg-neutral-900 rounded-full flex items-center justify-center">
            <FaPaperPlane className="text-4xl text-amber-400" />
          </div>
          <h3 className="uppercase font-semibold tracking-wide">Email Address</h3>
          <p className="text-gray-300">yourname@example.com</p>
        </div>

        {/* WEBSITE */}
        <div data-aos="fade-up" data-aos-delay="300" className="space-y-4">
          <div className="w-24 h-24 mx-auto bg-neutral-900 rounded-full flex items-center justify-center">
            <FaGlobe className="text-4xl text-amber-400" />
          </div>
          <h3 className="uppercase font-semibold tracking-wide">Website</h3>
          <p className="text-gray-300">www.yourportfolio.com</p>
        </div>

      </div>

      {/* CONTACT FORM SECTION */}
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10">

        {/* LEFT IMAGE */}
        <div data-aos="fade-right" className="w-full h-full">
          <img
            src="/images/me.png"
            alt="Contact"
            className="rounded-md shadow-lg w-full object-cover"
          />
        </div>

        {/* FORM */}
        <div data-aos="fade-left" className="bg-white text-black rounded-md p-8 shadow-xl">
          <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 px-4 py-3 rounded focus:border-amber-400 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 px-4 py-3 rounded focus:border-amber-400 outline-none"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full border border-gray-300 px-4 py-3 rounded focus:border-amber-400 outline-none"
            />

            <textarea
              rows={6}
              placeholder="Message"
              className="w-full border border-gray-300 px-4 py-3 rounded resize-none focus:border-amber-400 outline-none"
            ></textarea>

            <button
              type="submit"
              className="bg-amber-400 text-black font-semibold px-6 py-3 rounded hover:bg-amber-500 transition"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>

    </section>
  );
}
