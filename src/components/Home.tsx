import React from 'react';

export default function Home(){
  return (
    <section id='home' className='hero-slide relative'>
      <div className='slider relative overflow-hidden'>
        <div className='slide hero-img relative' style={{backgroundImage: 'url(/images/bg_1.jpg)'}}>
          <div className='absolute inset-0 overlay-dark'></div>
          <div className='relative max-w-6xl mx-auto px-4 py-24 text-white flex items-end'>
            <div className='w-full md:w-1/2 pb-12' data-aos='fade-up'>
              <h2 className='text-4xl md:text-6xl font-bold'>I'm Daniel Chidi</h2>
              <h3 className='text-xl md:text-2xl mt-2'>Frontend & Backend Developer</h3>
              <div className='mt-6'>
                {/* <a href='#contact' className='bg-[var(--accent)] px-5 py-3 rounded text-white mr-3'>Hire me</a>
                <a href='#projects' className='border border-white px-5 py-3 rounded'>My works</a> */}
              </div>
            </div>
          </div>
        </div>

        <div className='slide hero-img relative bg-no-repeat mt-[-5] mx-auto px-4 grid items-center md:grid-cols-2 gap-8'>
            <img src="images/software.jpg" alt="" />
          <div className='absolute inset-0 overlay-dark'></div>
          <div className='relative max-w-6xl mx-auto px-4  text-white flex items-end'>
            <div className='w-full md:w-1/2 pb-12 justify-between' data-aos='fade-up'>
              <h2 className='text-4xl md:text-6xl font-bold'>I'm a software developer based in Nigeria</h2>
              <div className='mt-10'>
                <a href='#contact' className='bg-[var(--accent)] px-5 py-3 rounded text-white mr-3'>Hire me</a>
                <a href='#projects' className='border border-white px-5 py-3 rounded'>My works</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
