"use client"
import { useEffect, useRef } from 'react';
import './animations.css';
import Hero from './hero';
import About from './about';
import Skills from './skills';
import Projects from './projects';
import Contact from './contact';
import Experience from './experience';
import Certificates from './certificates';

import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import Marqee from './marqee';

function App() {

const scrollRef = useRef<HTMLDivElement>(null);

useEffect(() => {

  if (!scrollRef.current) return;

  const scroll = new LocomotiveScroll({
    el: scrollRef.current,
    smooth: true,
  } as any);

  return () => scroll.destroy();

}, []);




  return (
    <div className="bg-[#0f0f0f] min-h-screen relative" style={{ scrollBehavior: 'smooth' }}       
      ref={scrollRef}
      data-scroll-container>
      <div className="main">
        <Hero />
        {/* <Marqee/> */}
      <About />
      <Experience/>
      <Skills />
      <Projects />
      <Certificates/>
      <Contact />
      </div>
    </div>
  );
}

export default App;
