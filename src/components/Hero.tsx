import React from 'react';

export default function Hero(){
  return (
    <section id='home' className='relative h-screen flex items-center'>
      <div className='absolute inset-0 bg-[url("/images/bg_1.jpg")] bg-cover bg-center filter brightness-50'></div>
      <div className='relative max-w-5xl mx-auto px-4 text-white' data-aos='fade-up'>
        <h1 className='text-4xl md:text-6xl font-bold'>Hi, I'm Daniel Chidi</h1>
        <p className='mt-4 text-lg md:text-2xl'>Frontend & Backend Developer — React · TypeScript · Spring Boot</p>
        <div className='mt-6 flex gap-4'>
          <a href='#contact' className='inline-block bg-[var(--accent)] px-5 py-3 rounded text-white'>Hire me</a>
          <a href='#projects' className='inline-block border border-white px-5 py-3 rounded'>My work</a>
        </div>
      </div>
    </section>
  );
}
