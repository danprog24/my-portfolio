// import React, { useState, useEffect } from 'react';
// import { HiMenu, HiX } from 'react-icons/hi';

// const links = [
//   { href: '#home', label: 'Home' },
//   { href: '#about', label: 'About' },
//   { href: '#resume', label: 'Resume' },
//   { href: '#services', label: 'Services' },
//   { href: '#skills', label: 'Skills' },
//   { href: '#projects', label: 'Projects' },
//   { href: '#blog', label: 'Blog' },
//   { href: '#contact', label: 'Contact' },
// ];

// export default function Navbar() {
//   const [dark, setDark] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);

//   useEffect(() => {
//     if (dark) document.documentElement.classList.add('dark');
//     else document.documentElement.classList.remove('dark');
//   }, [dark]);

//   return (
//     <header className='fixed w-full z-30 bg-white/80 dark:bg-black/60 backdrop-blur-sm shadow-sm'>
//       <div className='max-w-6xl mx-auto px-4 py-3 flex items-center justify-between'>
//         {/* Logo */}
//         <div className='text-lg font-bold'>Daniel Chidi</div>

//         {/* Desktop links */}
//         <nav className='hidden lg:flex space-x-6 text-sm'>
//           {links.map(l => (
//             <a key={l.href} href={l.href} className='hover:text-amber-400 transition'>
//               {l.label}
//             </a>
//           ))}
//         </nav>

//         {/* Right buttons */}
//         <div className='flex items-center gap-3'>
//           <button
//             onClick={() => setDark(d => !d)}
//             className='px-3 py-1 rounded border hover:bg-amber-400 hover:text-white transition'
//           >
//             {dark ? 'Light' : 'Dark'}
//           </button>

//           {/* Hamburger button for mobile */}
//           <button className='lg:hidden' onClick={() => setMobileOpen(!mobileOpen)}>
//             {mobileOpen ? <HiX size={24} /> : <HiMenu size={24} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile menu */}
//       {mobileOpen && (
//         <div className='lg:hidden bg-white dark:bg-black/90 backdrop-blur-md w-full px-4 py-5 flex flex-col space-y-4 absolute top-full left-0 shadow-md'>
//           {links.map(l => (
//             <a
//               key={l.href}
//               href={l.href}
//               className='text-sm hover:text-amber-400 transition'
//               onClick={() => setMobileOpen(false)}
//             >
//               {l.label}
//             </a>
//           ))}
//         </div>
//       )}
//     </header>
//   );
// }







import React, { useState, useEffect } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#resume', label: 'Resume' },
  { href: '#services', label: 'Services' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [dark, setDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    if (dark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [dark]);

  // Highlight active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 100; // offset for header
      for (let l of links) {
        const section = document.querySelector(l.href);
        if (section) {
          const top = section.getBoundingClientRect().top + window.scrollY;
          const bottom = top + section.clientHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            setActive(l.href);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderLink = (l: { href: string; label: string }, onClick?: () => void) => (
    <a
      key={l.href}
      href={l.href}
      onClick={onClick}
      className={`hover:text-amber-400 transition relative ${
        active === l.href ? 'text-amber-400' : ''
      }`}
    >
      {l.label}
      {/* underline */}
      {active === l.href && (
        <span className="absolute left-0 bottom-0 w-full h-[2px] bg-amber-400 rounded-full"></span>
      )}
    </a>
  );

  return (
    <header className="fixed w-full z-30 bg-white/80 dark:bg-black/60 backdrop-blur-sm shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="text-lg font-bold">Daniel Chidi</div>

        {/* Desktop links */}
        <nav className="hidden lg:flex space-x-6 text-sm">
          {links.map(l => renderLink(l))}
        </nav>

        {/* Right buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark(d => !d)}
            className="px-3 py-1 rounded border hover:bg-amber-400 hover:text-white transition"
          >
            {dark ? 'Light' : 'Dark'}
          </button>

          {/* Hamburger button for mobile */}
          <button className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white dark:bg-black/90 backdrop-blur-md w-full px-4 py-5 flex flex-col space-y-4 absolute top-full left-0 shadow-md">
          {links.map(l =>
            renderLink(l, () => setMobileOpen(false))
          )}
        </div>
      )}
    </header>
  );
}
