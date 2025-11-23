import React from 'react';

export default function Resume(){
  return (
    <section id='resume' className='py-20'>
      <div className='max-w-6xl mx-auto px-4'>
        <div className='text-center mb-8' data-aos='fade-up'>
          <h2 className='text-4xl font-bold'>Resume</h2>
          <p className='text-gray-600 dark:text-gray-300'>Education & Experience</p>
        </div>
        <div className='grid md:grid-cols-2 gap-6'>
          <div className='space-y-6'>
            <div className='p-6 bg-white dark:bg-gray-800 rounded shadow' data-aos='fade-up'>
              <span className='text-sm text-gray-500'>2017-2022</span>
              <h3 className='font-semibold text-xl'>Bachelor's Degree in Computer Science</h3>
              <p className='text-sm text-gray-600 dark:text-gray-300'>Ambrose Alli University</p>
            </div>
            <div className='p-6 bg-white dark:bg-gray-800 rounded shadow' data-aos='fade-up'>
              <span className='text-sm text-gray-500'>2014-2015</span>
              <h3 className='font-semibold text-xl'>Diploma Data Computing</h3>
              <p className='text-sm text-gray-600 dark:text-gray-300'>C.T.I School Of Tech</p>
            </div>
          </div>
          <div className='space-y-6'>
            <div className='p-6 bg-white dark:bg-gray-800 rounded shadow' data-aos='fade-up'>
              <span className='text-sm text-gray-500'>2022-2023</span>
              <h3 className='font-semibold text-xl'>Web Developement</h3>
              <p className='text-sm text-gray-600 dark:text-gray-300'>Aisotech Computers</p>
            </div>
            <div className='p-6 bg-white dark:bg-gray-800 rounded shadow' data-aos='fade-up'>
              <span className='text-sm text-gray-500'>2012-2012</span>
              <h3 className='font-semibold text-xl'>Computer Appreciation</h3>
              <p className='text-sm text-gray-600 dark:text-gray-300'>Vincalf Ventures</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
