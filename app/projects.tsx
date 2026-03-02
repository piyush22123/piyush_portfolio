"use client"
import { ExternalLink, Github, Key } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInView } from './hooks/use-in-view';
import { useState } from 'react';

interface Project {
  title: string;
  description: string;
  detail: string[];
  tags: string[];
  gradient: string;
  videopath: string;
  github: string,
  live: string,
}

const projects: Project[] = [
  {
    title: 'Job Skill Analyzer',
    description: ' full-stack web application enabling users to analyze their resumes against job descriptions to identify matching and missing skills and suggest course for missing skills.',
    detail: [
      "Built an Analyzer page that processes resumes as pdf and job descriptions, highlighting skill gaps and generating interactive Pie chart visualizations, increasing user insight by 75%.",
      "Integrated a recommendation engine providing Free curated courses per missing skill, helping users improve employability and readiness for targeted roles.",
      "Implemented Login/SignUp for secure authentication using JWT",
      "Tech Stack: React, Node.js, Express, MongoDB Atlas, Chart.js, JWT Authentication."
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Clerk', 'Tailwind css'],
    gradient: 'from-indigo-600/40 to-purple-600/40',
    videopath: '/videos/job-skill-analyzer.mp4',
    github: 'https://github.com/piyush22123/job_skill_analyzer',
    live: 'https://github.com/piyush22123/job_skill_analyzer',
  },

  {
    title: 'SkyCast',
    description: 'weather app that displays real-time weather condition with different parameters along with 5-day forecasts.',
    detail: [
      "Developed a user-friendly weather web application allowing users to access real-time weather data by city name search.",
      "Displayed detailed weather insights including temperature, sunrise, sunset, humidity, and wind speed.",
      "Added a responsive interface and a dedicated forecast section showing 5-day weather predictions.",
      "Utilized OpenWeather API to fetch real-time location-based weather data efficiently.",
      "Tech Stack: React.js, CSS3, OpenWeather API."
    ],
    tags: ['React.js', 'CSS3', 'OpenWeather API'],
    gradient: 'from-purple-600/40 to-pink-600/40',
    videopath: '/videos/skycast.mp4',
    github: 'https://github.com/piyush22123/SkyCast',
    live: 'https://skycast-in.netlify.app/',
  },

  {
    title: 'Jarvis',
    description: 'Python Voice assistant who can call, search on wikipedia, play music on youtube, sent message on whatsapp, open google, etc.',
    detail: [
      "Built a voice-controlled assistant using speech recognition and text-to-speech for real-time interaction.",
      "Integrated automation features including WhatsApp messaging, web search, and YouTube music playback.",
      "Loaded contacts from JSON files and automated messaging using PyWhatKit.",
      "Enabled information retrieval through Wikipedia API and browser automation.",
      "Tech Stack: Python, pyttsx3, speech_recognition, pywhatkit, Wikipedia API, JSON."
    ],
    tags: ['Python', 'pyttsx', 'pyAudio', 'PyWhatKit'],
    gradient: 'from-blue-600/40 to-indigo-600/40',
    videopath: '#',
    github: 'https://github.com/piyush22123/jarvis',
    live: 'https://github.com/piyush22123/jarvis',
  },

  {
    title: 'Duo Studio Clone',
    description: 'Recreated the Award winning website "Duo studio" home page.',
    detail: [
      "Recreated the award-winning Duo Studio homepage with smooth animations and modern UI design.",
      "Implemented advanced scroll-based animations using GSAP and Locomotive.js.",
      "Built a fully responsive layout ensuring compatibility across mobile and desktop devices.",
      "Tech Stack: HTML, CSS, JavaScript, GSAP.js, Locomotive.js."
    ],
    tags: ['HTML', 'CSS', 'GSAP js', 'Locomotive js'],
    gradient: 'from-green-600/40 to-teal-600/40',
    videopath: '/videos/duostudio.mp4',
    github: 'https://github.com/piyush22123/Duo-Studio_clone',
    live: 'https://duo-studio-clone-web.netlify.app/',
  },

  {
    title: 'To-Do App',
    description: 'Simple To-Do web app allow user to add, complete and delete daily tasks.',
    detail: [
      "Developed a task management web application allowing users to add, mark complete, and delete daily tasks.",
      "Implemented dynamic task updates using JavaScript DOM manipulation.",
      "Designed a clean and responsive user interface for easy task tracking.",
      "Stored and managed tasks efficiently within the browser session.",
      "Tech Stack: HTML, CSS, JavaScript."
    ],
    tags: ['HTML', 'CSS', 'javascript'],
    gradient: 'from-sky-600/40 to-blue-600/40',
    videopath: '/videos/todo.mp4',
    github: 'https://github.com/piyush22123/To-Do_List-app',
    live: 'https://to-do-list-app-mini-project.netlify.app/',
  },

  {
    title: 'PackHunt',
    description: 'package management web application which allow user to download multiple web applications and softwares in single click my making a package of selected apps and software.',
    detail: [
      "Developed a package management web application that allows users to select and download multiple software applications in a single package.",
      "Implemented dynamic package creation based on user-selected applications.",
      "Built backend functionality using PHP to manage packages and download processes.",
      "Designed a simple and responsive interface for easy software selection.",
      "Tech Stack: PHP, HTML, CSS."
    ],
    tags: ['PHP', 'HTML', 'CSS', 'Ninite packages'],
    gradient: 'from-orange-600/40 to-red-600/40',
    videopath: '#',
    github: '#',
    live: '#',
  },
];

function ProjectCard({ project, delay, animate }: { project: Project; delay: number; animate: boolean }) {

  const[ishover, setHover] = useState(false);

  return (
    <div
      className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden
        hover:border-indigo-500/40 hover:-translate-y-2 hover:shadow-[0_8px_40px_rgba(99,102,241,0.2)]
        transition-all duration-300 relative"
      style={{
        opacity: animate ? 1 : 0,
        transform: animate ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms, box-shadow 0.3s, border-color 0.3s, translate 0.3s`,
      }}
    >

<div
  onMouseEnter={() => setHover(true)}
  onMouseLeave={() => setHover(false)}
  className="glass-card w-[90%] h-full absolute left-0 z-50 p-6"
>

  {/* Title */}
  <h3 className="text-white font-semibold text-xl mb-4 border-b border-white/30 pb-2">
    {project.title}
  </h3>

  {/* Detail Points */}
  <ul className="space-y-2 text-sm text-gray-200 leading-relaxed list-disc pl-5">
    {
      project.detail.map((item, i) => (
        <li
          key={i}
          className="hover:text-white transition-colors duration-200"
        >
          {item}
        </li>
      ))
    }
  </ul>

</div>

<div className="card">
        {/* video area */}
      <div className={`h-44 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
        <video src={project.videopath} 
        autoPlay 
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col gap-3">
        <h3 className="text-white font-bold text-lg">{project.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs border border-indigo-500/40 text-indigo-300 bg-indigo-600/10 px-2.5 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-2">
          <Button
            size="sm"
            variant="outline"
            className=" border-white/20 text-white bg-transparent hover:bg-white/10 rounded-full text-xs"
          >
            <a href={project.github} className='flex gap-2'>
            <Github className="w-3.5 h-3.5" />
            GitHub
            </a>
          </Button>
          <Button
            size="sm"
            className=" bg-indigo-600 hover:bg-indigo-500 text-white rounded-full text-xs"
          >
            <a href={project.live} target='_blank' className='flex gap-2'>
            <ExternalLink className="w-3.5 h-3.5" />
            Live Demo
            </a>
          </Button>
        </div>
      </div>
</div>
    </div>
  );
}


export default function Projects() {
  const { ref, inView } = useInView();

  const [viewMore, setViewMore] = useState(3);
  const [isView, setisView] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleView = () => {
    setLoading(true);

    setTimeout(() => {
      if (viewMore === 3) {
        setViewMore(6);
        setisView(false);
      } else {
        setViewMore(3);
        setisView(true);
      }
      setLoading(false);
    }, 600); // fake loading effect
  };

  return (
    <section
      id="projects"
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#0f0f0f] py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-indigo-500" />
          <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase">
            Projects
          </span>
        </div>

        <h2 className="text-4xl font-bold text-white mb-12">
          Featured
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            {" "}Work
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, viewMore).map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              delay={i * 80}
              animate={inView}
            />
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center mt-10">
          <button
            onClick={handleView}
            disabled={loading}
            className="px-6 py-3 rounded-lg 
            bg-gradient-to-r from-indigo-500 to-purple-500
            text-white font-medium
            hover:scale-105
            transition-all duration-300
            shadow-lg
            disabled:opacity-60
            flex items-center gap-2"
          >

            {loading && (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            )}

            {loading
              ? "Loading..."
              : isView
              ? "View More"
              : "View Less"}
          </button>
        </div>

      </div>
    </section>
  );
}
