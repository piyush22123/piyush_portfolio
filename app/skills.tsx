"use client"
import { useEffect, useState } from 'react';
import { useInView } from './hooks/use-in-view';

import { IconType } from "react-icons";
import { FaReact, FaPython, FaJava, FaGithub, FaHtml5, FaCss3, FaBootstrap } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { DiMysql } from "react-icons/di";
import { SiNextdotjs, SiJavascript } from "react-icons/si";


interface Skill {
  icon: IconType;
  name: string;
  level: number;
}

const skills: Skill[] = [
  { icon: FaHtml5, name: 'HTML', level: 95 },
  { icon: FaCss3, name: 'CSS', level: 90 },
  { icon: SiJavascript, name: 'JavaScript', level: 72 },
  { icon: FaReact, name: 'React', level: 80 },
  { icon: SiNextdotjs, name: 'Next.js', level: 50 },
  { icon: RiTailwindCssFill, name: 'Tailwind CSS', level: 90 },
  { icon: FaJava, name: 'Java', level: 70 },
  { icon: FaPython, name: 'Python', level: 55 },
  { icon: DiMysql, name: 'SQL', level: 70 },
  { icon: FaGithub, name: 'GitHub', level: 60 },
  { icon: FaBootstrap, name: 'Bootstrap', level: 80},
];


function SkillCard({
  skill,
  delay,
  animate
}: {
  skill: Skill;
  delay: number;
  animate: boolean;
}) {

  const [barWidth, setBarWidth] = useState(0);

  useEffect(() => {
    if (!animate) return;
    const t = setTimeout(() => setBarWidth(skill.level), delay + 300);
    return () => clearTimeout(t);
  }, [animate, delay, skill.level]);

  const Icon = skill.icon;

  return (
    <div
      className="group relative bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col gap-4
        hover:-translate-y-1.5 hover:border-indigo-500/50 transition-all duration-300
        hover:shadow-[0_0_24px_rgba(99,102,241,0.25)]"
      style={{
        opacity: animate ? 1 : 0,
        transform: animate ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`
      }}
    >

      <div className="flex items-center gap-3">

        <Icon className="text-indigo-400 text-2xl" />

        <span className="text-white font-semibold">
          {skill.name}
        </span>

        <span className="ml-auto text-indigo-400 text-sm font-medium">
          {skill.level}%
        </span>

      </div>


      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">

        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-700 ease-out"
          style={{ width: `${barWidth}%` }}
        />

      </div>

    </div>
  );
}



export default function Skills() {

  const { ref, inView } = useInView();

  return (

    <section
      id="skills"
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#0a0a0a] py-28 px-6"
    >

      <div className="max-w-6xl mx-auto">


        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-indigo-500" />
          <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase">
            Skills
          </span>
        </div>


        <h2 className="text-4xl font-bold text-white mb-12">
          Skills And{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            Technologies
          </span>
        </h2>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {skills.map((skill, i) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              delay={i * 80}
              animate={inView}
            />
          ))}

        </div>


      </div>

    </section>
  );
}