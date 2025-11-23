import React from 'react';

const skills = [
  { name: 'React', pct: 85 },
  { name: 'TypeScript', pct: 80 },
  { name: 'Tailwind CSS', pct: 85 },
  { name: 'Java', pct: 75 },
  { name: 'Spring Boot', pct: 75 },
  { name: 'Node.js', pct: 70 },
];

export default function Skills(){
  return (
    <section id='skills' className='py-20'>
      <div className='max-w-4xl mx-auto px-4' data-aos='fade-up'>
        <h2 className='text-3xl font-bold mb-6'>Skills</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          {skills.map(s => (
            <div key={s.name}>
              <div className='flex justify-between mb-1'><span>{s.name}</span><span>{s.pct}%</span></div>
              <div className='w-full bg-gray-200 rounded h-3'>
                <div className='bg-[var(--accent)] h-3 rounded' style={{ width: `${s.pct}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
