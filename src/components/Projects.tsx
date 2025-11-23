import React from 'react';

const projects = [
  { title: 'Job Board App', desc: 'Full-stack job portal using Spring Boot + React', img: '/images/job.webp' },
  { title: 'Chat System API', desc: 'Real-time messaging API with WebSocket', img: '/images/chatApp.webp' },
  { title: 'Recipe Web Application', desc: 'This site — React + Tailwind', img: '/images/recipe.jpg' },
];

export default function Projects(){
  return (
    <section id='projects' className='py-20 bg-gray-50 dark:bg-gray-800'>
      <div className='max-w-5xl mx-auto px-4' data-aos='fade-up'>
        <h2 className='text-3xl font-bold mb-6'>Projects</h2>
        <div className='grid md:grid-cols-3 gap-6'>
          {projects.map((p, i) => (
            <div key={i} className='rounded overflow-hidden shadow group'>
              <div className='h-48 bg-cover bg-center' style={{ backgroundImage: `url(${p.img})` }}></div>
              <div className='p-4'>
                <h3 className='font-semibold'>{p.title}</h3>
                <p className='text-sm text-gray-600 dark:text-gray-300'>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
