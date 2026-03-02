"use client";

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#0a0a0a] py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Label */}
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-indigo-500" />
          <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase">
            Experience
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl font-bold text-white mb-12">
          Work{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            Experience
          </span>
        </h2>


        {/* Experience Card */}
        <div
          className="
          relative
          bg-white/5
          border border-white/10
          rounded-2xl
          p-8
          hover:border-indigo-500/50
          transition-all
          duration-300
          hover:shadow-[0_0_30px_rgba(99,102,241,0.25)]
        "
        >

          {/* Job Title */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">

            <div>

              <h3 className="text-xl font-semibold text-white">
                React Developer Intern
              </h3>

              <p className="text-indigo-400 font-medium">
                Aimerse Technology India Pvt. Ltd.
              </p>

            </div>


            <span className="text-sm text-gray-400 mt-2 md:mt-0">
              Nov 2025 – February 2026
            </span>

          </div>


          {/* Bullet Points */}

          <ul className="space-y-4 text-gray-300">

            <li className="flex gap-3">
              <span className="text-indigo-400 mt-1">•</span>
              Created responsive Web pages and reusable UI components using React.js,
              Next.js, Tailwind CSS, and Bootstrap.
            </li>

            <li className="flex gap-3">
              <span className="text-indigo-400 mt-1">•</span>
              Integrated RESTful APIs to fetch and render dynamic data across
              multiple application modules.
            </li>

            <li className="flex gap-3">
              <span className="text-indigo-400 mt-1">•</span>
              Improved UI consistency and page responsiveness through
              component-based architecture.
            </li>

            <li className="flex gap-3">
              <span className="text-indigo-400 mt-1">•</span>
              Collaborated with designers and backend developers to deliver
              production-ready features.
            </li>

          </ul>


          {/* Tech Tags */}

          <div className="flex flex-wrap gap-2 mt-6">

            <span className="px-3 py-1 text-xs rounded-full bg-indigo-500/20 text-indigo-300">
              React.js
            </span>

            <span className="px-3 py-1 text-xs rounded-full bg-indigo-500/20 text-indigo-300">
              Next.js
            </span>

            <span className="px-3 py-1 text-xs rounded-full bg-indigo-500/20 text-indigo-300">
              Tailwind CSS
            </span>

            <span className="px-3 py-1 text-xs rounded-full bg-indigo-500/20 text-indigo-300">
              Bootstrap 5 / ReactBootstrap
            </span>

            <span className="px-3 py-1 text-xs rounded-full bg-indigo-500/20 text-indigo-300">
              REST API
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-indigo-500/20 text-indigo-300">
              Github
            </span>

          </div>

        </div>


      </div>
    </section>
  );
}