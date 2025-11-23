import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from './components/Navbar';
import Resume from './components/Resume';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Counters from './components/Counters';
import HireMe from './components/HireMe';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Home from './components/Home';
import Blog from './components/Blog';
import About from './components/About';

export default function App() {
  useEffect(() => { AOS.init({ duration: 900, once: true }); }, []);

  return (
    <div className='min-h-screen font-sans bg-white dark:bg-gray-900 text-gray-900 dark:text-white'>
      <Navbar />
      <main className='pt-16'>
        <Home />
        <About/>
        <Resume />
        <Services />
        <Skills />
        <Projects />
        <Blog />
        <Counters />
        <HireMe />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
