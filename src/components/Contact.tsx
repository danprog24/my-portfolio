// import React from 'react';

// export default function Contact(){
//   return (
//     <section id='contact' className='py-20 bg-gray-50 dark:bg-gray-800'>
//       <div className='max-w-6xl mx-auto px-4'>
//         <div className='text-center mb-8' data-aos='fade-up'>
//           <h2 className='text-4xl font-bold'>Contact Me</h2>
//         </div>
//         <div className='grid md:grid-cols-2 gap-8'>
//           <form className='bg-white dark:bg-gray-900 p-6 rounded shadow' data-aos='fade-up'>
//             <input className='w-full p-3 border rounded mb-4' placeholder='Name' />
//             <input className='w-full p-3 border rounded mb-4' placeholder='Email' />
//             <input className='w-full p-3 border rounded mb-4' placeholder='Subject' />
//             <textarea className='w-full p-3 border rounded mb-4' rows={6} placeholder='Message'></textarea>
//             <button className='bg-orange-500 px-4 py-2 rounded text-white'>Send Message</button>
//           </form>
//           <div className='p-6 bg-none rounded shadow flex items-center' data-aos='fade-up'>
//             <img src="images/me.png" alt="" className='' />
//             {/* <div>
//               <p className='mb-2'><strong>Address:</strong> Osun State, Nigeria</p>
//               <p className='mb-2'><strong>Phone:</strong> +234 000 000 0000</p>
//               <p className='mb-2'><strong>Email:</strong> danprog24@gmail.com</p>
//             </div> */}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }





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
