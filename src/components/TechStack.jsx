// src/components/TechStack.jsx
import React from "react";

const TechStack = () => {
  // Daftar skill (Bisa ditambah sesuka hati)
  const skills = ["React", "Tailwind CSS", "Javascript", "HTML5", "CSS3", "Git", "GitHub", "Vite", "Figma", "Node.js"];

  return (
    <section className="py-20 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Technologies I Use</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Tools and frameworks that power my development</p>
      </div>

      {/* Container Marquee */}
      <div className="relative flex w-full overflow-hidden mask-gradient">
        {/* Layer Gradient Kiri & Kanan (Efek Fade Out) */}
        <div className="absolute top-0 left-0 z-10 h-full w-20 bg-gradient-to-r from-white dark:from-slate-900 to-transparent"></div>
        <div className="absolute top-0 right-0 z-10 h-full w-20 bg-gradient-to-l from-white dark:from-slate-900 to-transparent"></div>

        {/* Wrapper Animasi */}
        {/* Kita render skills 2 kali agar looping-nya mulus (Seamless) */}
        <div className="flex animate-scroll whitespace-nowrap py-4">
          {/* Loop Pertama */}
          {skills.map((skill, index) => (
            <div
              key={`list-1-${index}`}
              className="mx-6 flex items-center justify-center px-6 py-3 border border-slate-200 rounded-xl bg-slate-50 dark:bg-slate-800 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold shadow-sm hover:border-blue-500 hover:text-blue-600 hover:shadow-md transition-all cursor-pointer"
            >
              {skill}
            </div>
          ))}

          {/* Loop Kedua (Duplikat untuk efek infinite) */}
          {skills.map((skill, index) => (
            <div
              key={`list-2-${index}`}
              className="mx-6 flex items-center justify-center px-6 py-3 border  rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300  font-semibold shadow-sm hover:border-blue-500 hover:text-blue-600 hover:shadow-md transition-all cursor-pointer"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
