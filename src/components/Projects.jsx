// src/components/Projects.jsx
import React from "react";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  // DATA PROJECT (Array of Objects)
  // Ganti data ini dengan project aslimu nanti
  const projectsData = [
    {
      title: "E-Commerce Dashboard",
      description: "Dashboard admin responsif untuk mengelola produk, pesanan, dan analitik penjualan. Dilengkapi dengan dark mode dan grafik interaktif.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["React", "Tailwind", "Recharts"],
      demoLink: "#",
      repoLink: "#",
    },
    {
      title: "Social Media App",
      description: "Platform media sosial dengan fitur real-time chat, posting gambar, dan sistem like/comment menggunakan Firebase.",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["React", "Firebase", "Redux"],
      demoLink: "#",
      repoLink: "#",
    },
    {
      title: "Travel Booking UI",
      description: "Landing page modern untuk aplikasi travel dengan animasi smooth scroll dan galeri foto interaktif.",
      image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["React", "Framer Motion", "Tailwind"],
      demoLink: "#",
      repoLink: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">Featured Projects</h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">Berikut adalah beberapa projek terbaik yang pernah saya kerjakan, mulai dari website sederhana hingga aplikasi web yang kompleks.</p>
        </div>

        {/* Grid Container */}
        {/* grid-cols-1 (HP), md:grid-cols-2 (Tablet), lg:grid-cols-3 (Laptop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={index}
              {...project} // Mengirim semua properti object ke component
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
