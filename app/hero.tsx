"use client"
import { useEffect, useState } from 'react';
import { ArrowDown, Download, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Typewriter } from 'react-simple-typewriter';


export default function Hero() {
  const [visible, setVisible] = useState(false);
  

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };




  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-[#0f0f0f] relative overflow-hidden"
    >
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />


      <div className="max-w-6xl mx-auto px-6 pt-20 pb-16 w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left: text content */}
        <div
          className={`flex flex-col gap-6 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-indigo-500" />
            <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase">
              Web Developer
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
            Hi, I&apos;m{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              Piyush
            </span>
            <br />
            <span className='text-5xl'>
             <Typewriter
              words={[
                "Frontend Developer",
                "Web Developer",
                "Software Engineer"
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={200}
              deleteSpeed={40}
              delaySpeed={1500}
            />
            </span>
          </h1>

          <p className="text-gray-400 text-lg leading-relaxed max-w-md">
            Passionated Developer specializing in React and modern web applications. Looking for an entry-level Software Engineer or Frontend Developer role.
          </p>

          <div
            className={`flex flex-wrap gap-4 transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Button
              onClick={scrollToProjects}
              className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full px-7 py-5 text-base font-medium transition-all duration-200 hover:shadow-[0_0_24px_rgba(99,102,241,0.55)]"
            >
              View Projects
            </Button>
            <Button
              variant="outline"
              className="rounded-full px-7 py-5 text-base font-medium border-white/20 text-white bg-transparent hover:bg-white/10 hover:border-white/40 transition-all duration-200 gap-2"
            >
              <Download className="w-4 h-4" />
               <a href="/resume.pdf" download>Download Resume</a>
            </Button>
          </div>

          {/* Social links */}
          <div
            className={`flex items-center gap-4 mt-2 transition-all duration-700 delay-300 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <a
              href="https://github.com/piyush22123" target="_blank"
              className="text-gray-500 hover:text-white transition-colors duration-200"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/piyushmalviya/" target="_blank"
              className="text-gray-500 hover:text-white transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Right: avatar / illustration */}
        <div
          className={`flex justify-center items-center transition-all duration-700 delay-150 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative">
            {/* Glowing ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 blur-2xl opacity-30 scale-110" />
            {/* Avatar circle */}
            <div className="relative w-72 h-72 md:w-80 md:h-95 flex items-center justify-center overflow-hidden border-b-2">
            <img src="/bw.png" alt="" 
            style={{ animation: 'bounceDown 2s ease-in-out infinite' }}
            />
            </div>

            {/* Floating badges */}
            <div
              className="absolute -top-3 -right-4 bg-indigo-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg"
              style={{ animation: 'floatUp 3s ease-in-out infinite' }}
            >
              React ⚛️
            </div>
            <div
              className="absolute -bottom-3 -left-4 bg-purple-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg"
              style={{ animation: 'floatUp 3s ease-in-out infinite 1.5s' }}
            >
              java 🔷
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown
          className="w-4 h-4"
          style={{ animation: 'bounceDown 1.5s ease-in-out infinite' }}
        />
      </div>
    </section>
  );
}
