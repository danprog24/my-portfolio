import React from 'react';

export default function HireMe(){
  return (
    <section className='py-20' style={{backgroundImage: 'url(/images/bg_1.jpg)', backgroundSize: 'cover'}}>
      <div className='bg-black/60 py-20'>
        <div className='max-w-6xl mx-auto px-4 text-center text-white' data-aos='fade-up'>
          <h2 className='text-4xl font-bold'>I'm <span className='text-orange-400'>Available</span> for Freelancing</h2>
          <p className='mt-4'>Let's build something great together.</p>
          <a href='#contact' className='mt-6 inline-block bg-orange-500 px-6 py-3 rounded'>Hire me</a>
        </div>
      </div>
    </section>
  );
}
