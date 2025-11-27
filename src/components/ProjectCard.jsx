// src/components/ProjectCard.jsx
import React from "react";
import { ExternalLink, Github } from "lucide-react";

const ProjectCard = ({ title, description, image, tags, demoLink, repoLink }) => {
  return (
    <div className=" bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border ">
      {/* BAGIAN GAMBAR (Dengan Efek Zoom saat Hover) */}
      <div className="relative overflow-hidden h-48 w-full">
        <img src={image} alt={title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
        {/* Overlay gelap saat hover (Opsional, agar teks lebih terbaca jika ditaruh di atas gambar) */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
      </div>

      {/* BAGIAN KONTEN */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">{title}</h3>
        <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 leading-relaxed line-clamp-3">{description}</p>

        {/* Tags Teknologi */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag, index) => (
            <span key={index} className="px-3 py-1 bg-blue-50 dark:bg-slate-700 dark:text-blue-300 text-blue-600 text-xs font-medium rounded-full">
              {tag}
            </span>
          ))}
        </div>

        {/* Tombol Action */}
        <div className="flex gap-4 pt-4 border-t border-slate-100">
          <a href={demoLink} className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors">
            <ExternalLink size={16} /> Live Demo
          </a>
          <a href={repoLink} className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors">
            <Github size={16} /> Source Code
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
