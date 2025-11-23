import React, { useEffect, useState } from 'react';
import CountUp from 'react-countup';
import AOS from 'aos';
import 'aos/dist/aos.css';

const items = [
  { value: 100, label: 'Colaborations and more' },
  { value: 1200, label: 'Complete Projects' },
  { value: 500, label: 'Happy Customers' },
  { value: 500, label: 'Cups of Coffee' },
];

export default function Counters() {
  const [viewed, setViewed] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const handleScroll = () => {
      const element = document.getElementById('counters-section');
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const isVisible = rect.top <= window.innerHeight && rect.bottom >= 0;

      if (isVisible) {
        setViewed(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // check on load

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="counters-section"
      className="relative py-20 bg-cover bg-center"
      style={{ backgroundImage: "url('/src/assets/bg_1.jpg')" }}
    >
      {/* Overlay for better contrast */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {items.map((it, idx) => (
          <div
            key={idx}
            data-aos="fade-up"
            data-aos-delay={idx * 200}
            className="rounded-xl border border-white border-opacity-30 p-6 transition-all duration-300 transform hover:bg-orange-500 hover:scale-105 hover:shadow-2xl cursor-pointer"
          >
            <div className="text-4xl font-bold text-white transition-all duration-300 hover:text-5xl">
              {viewed ? <CountUp end={it.value} duration={2} /> : 0}
            </div>
            <div className="mt-2 text-lg text-white transition-all duration-300 hover:text-xl">
              {it.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
