import React from 'react';
import { FaFlask, FaLightbulb, FaLaptopCode } from 'react-icons/fa';

const items = [
  { icon: <FaLaptopCode />, title: 'Web  App Development' },
  { icon: <FaFlask />, title: 'Business Branding' },
  { icon: <FaLightbulb />, title: 'Product Strategy' },
];

export default function Services(){
  return (
    <section id='services' className='py-20 bg-gray-50 dark:bg-gray-800'>
      <div className='max-w-6xl mx-auto px-4'>
        <div className='text-center mb-8' data-aos='fade-up'>
          <h2 className='text-4xl font-bold'>Services</h2>
        </div>
        <div className='grid md:grid-cols-3 gap-6'>
          {items.map((it, i) => (
            <div key={i} className='p-6 bg-white dark:bg-gray-700 rounded shadow text-center' data-aos='fade-up'>
              <div className='text-3xl text-orange-400 mb-4'>{it.icon}</div>
              <h3 className='font-semibold'>{it.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
