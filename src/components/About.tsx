import React from 'react';

export default function About(){
  return (
    <section id='about' className='py-20 bg-gray-50 dark:bg-gray-800'>
      <div className='max-w-4xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center'>
        <div data-aos='fade-right'>
          <img src='/images/me.png' alt='Daniel' className='rounded shadow-lg' />
        </div>
        <div data-aos='fade-left'>
          <h2 className='text-3xl font-bold mb-4'>About Me</h2>
          <p className='mb-4'>I am a passionate and versatile software developer with over 1 year of professional experience 
            specializing in frontend and backend development. I have strong skills in React, TypeScript, HTML5, CSS3, JavaScript,
            and backend technologies such as Java Spring Boot. 
            I am experienced in building responsive, user-friendly web applications and have a solid understanding of full-stack development, REST APIs, and database integration.
            I thrive in problem-solving, creating efficient code, and delivering projects that meet client requirements. My portfolio showcases my ability to combine design,
            functionality, and performance, along with a keen eye for UI/UX. 
            I am always eager to learn new technologies and contribute to innovative projects.</p>
          {/* <ul className='space-y-2 text-sm'>
            <li><strong>Email:</strong> danprog24@gmail.com</li>
            <li><strong>Location:</strong> Osun State, Nigeria</li>
            <li><strong>Experience:</strong> 1+ year in Frontend & Backend</li>
            <li><strong>GitHub:</strong> <a href='https://github.com/danprog24' className='text-orange-400'>github.com/danprog24</a></li>
          </ul> */}
        </div>
      </div>
    </section>
  );
}
