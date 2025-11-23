import React from 'react';
import { FaTwitter, FaFacebookF, FaInstagram } from 'react-icons/fa';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* About */}
          <div>
            <h2 className="text-xl font-bold mb-4">About</h2>
            <p className="md:text-[10.7px] text-[12px] text-gray-400 mb-4">
              I’m a passionate full-stack developer specializing in React, TypeScript,
              and Java backend development. I build responsive, high-performance web 
              applications that combine great design with seamless functionality.
              Always learning, always coding, always creating.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaTwitter />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaFacebookF />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h2 className="text-xl font-bold mb-4">Links</h2>
            <ul className="space-y-2">
              {['Home', 'About', 'Services'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="flex items-center text-gray-400 hover:text-white transition">
                    <HiOutlineArrowNarrowRight className="mr-2" /> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-xl font-bold mb-4">Services</h2>
            <ul className="space-y-2">
              {['Web Design', 'Web Development', 'Business Strategy'].map((service) => (
                <li key={service}>
                  <a href="#" className="flex items-center text-gray-400 hover:text-white transition">
                    <HiOutlineArrowNarrowRight className="mr-2" /> {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-xl font-bold mb-4">Have a Questions?</h2>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center">
                <span className="mr-2">📞</span>
                <a href="tel:+23923929210" className="hover:text-white">+234 708 9535 073</a>
              </li>
              <li className="flex items-center">
                <span className="mr-2">✉️</span>
                <a href="mailto:info@yourdomain.com" className="hover:text-white">info@dannycode.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-6 pb-4 text-center text-gray-500">
          <p>
            Copyright &copy; {new Date().getFullYear()} All rights reserved | tobason17@gmail.com
          </p>
        </div>
      </div>
    </footer>
  );
}
