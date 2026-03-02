"use client"
import { useInView } from './hooks/use-in-view';
import { CheckCircle2 } from 'lucide-react';


const journey = [
  'I enjoy building responsive and user-friendly web applications and solving real-world problems through code.',
  'I have hands-on experience developing projects using React, Tailwind CSS, Node.js, and MongoDB.',
  'Currently seeking an entry-level Software Developer or Frontend Developer role.',
  'Love solving DSA problems to improve problem solving skills'
];

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#0f0f0f] py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-indigo-500" />
          <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase">About Me</span>
        </div>

        <div
          className={`grid md:grid-cols-2 gap-16 items-center transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Left: image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 blur-2xl opacity-20 scale-105" />
              <div className="relative w-72 h-80 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border border-indigo-500/30 flex items-center justify-center shadow-2xl overflow-hidden">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-5xl shadow-lg">
                    <img src="/piyush_img.png" alt="" className=''/>
                  </div>
                  <div className="text-center">
                    <p className="text-white font-bold text-lg">Piyush Malviya</p>
                    <p className="text-indigo-400 text-sm">Web Developer / Software engineer</p>
                  </div>
                  <div className="flex gap-2 flex-wrap justify-center px-4">
                    {['React', 'Java', 'DSA'].map((t) => (
                      <span key={t} className="text-xs bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 px-2 py-0.5 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              {/* Accent corner dot */}
              <div className="absolute -bottom-3 -right-3 w-6 h-6 rounded-full bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.8)]" />
            </div>
          </div>

          {/* Right: text */}
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl font-bold text-white leading-tight">
              Crafting Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Experiences</span>
            </h2>
            <p className="text-gray-400 leading-relaxed">
              MCA student and frontend-focused developer with strong skills in React, JavaScript, and modern UI development.
            </p>
            <ul className="flex flex-col gap-3">
              {journey.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
