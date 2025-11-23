import React from 'react';

const posts = [
  { title: 'Why Modern Technology is Key', date: 'June 21, 2019', short:'Modern technology is key because it simplifies work, boosts efficiency, and enables faster innovation—making it essential for staying competitive in today’s world.', img: '/images/tech.jpg' },
  { title: 'Build Modern Web Apps', date: 'July 10, 2019', short:'Build modern web apps that are fast, responsive, and scalable—crafted with clean code, intuitive design, and the latest technologies to deliver an exceptional user experience.', img: '/images/mobile.webp' },
  { title: 'APIs with Spring boot & Spring', date: 'Aug 5, 2019', short:'Build secure, high-performance APIs using Spring Boot and Spring—designed for speed, reliability, and seamless integration with modern applications.', img: '/images/api.png' },
];

export default function Blog(){
  return (
    <section id='blog' className='py-20'>
      <div className='max-w-6xl mx-auto px-4'>
        <div className='text-center mb-8' data-aos='fade-up'>
          <h2 className='text-4xl font-bold'>Blog</h2>
        </div>
        <div className='grid md:grid-cols-3 gap-6'>
          {posts.map((p, i) => (
            <article key={i} className='bg-white dark:bg-gray-800 rounded shadow' data-aos='fade-up'>
              <img src={p.img} alt={p.title} className='w-full h-48 object-cover rounded-t' />
              <div className='p-4'>
                <p className='text-sm text-gray-500'>{p.date}</p>
                <h3 className='font-semibold'>{p.title}</h3>
                <p className='text-sm text-gray-600 dark:text-gray-300'>{p.short}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
