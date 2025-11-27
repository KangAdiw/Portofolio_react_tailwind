// src/components/About.jsx
import React, { useState } from "react";
import { BookOpen, Briefcase, Award, Code } from "lucide-react";

const About = () => {
  // State untuk Tab yang aktif
  const [activeTab, setActiveTab] = useState("education");

  // DATA ABOUT (Ganti dengan data aslimu)
  const aboutData = {
    education: [
      {
        year: "2021 - 2025",
        title: "S1 Teknik Informatika",
        place: "STMIK Mardira Indonesia",
        description: "Lulus dengan predikat memuaskan. Skripsi: Perancangan Sistem Informasi Posyandu Berbasis Web dengan Algoritma Decision Tree.",
      },
      {
        year: "2017 - 2019",
        title: "SMA ",
        place: "SMA Negeri 1 Lumbung",
        description: "Jurusan IPA",
      },
    ],
    experience: [
      {
        year: "2024 (MSIB)",
        title: "Data Analyst Intern",
        place: "RevoU Tech Academy",
        description: "Belajar mendalam tentang analisis data, Python, dan visualisasi data menggunakan Tableau & Google Data Studio.",
      },
      {
        year: "2023",
        title: "Frontend Developer Freelance",
        place: "Projects Mandiri",
        description: "Membangun landing page UMKM dan aplikasi web sederhana menggunakan React JS.",
      },
    ],
    certifications: [
      {
        year: "2024",
        title: "Full Stack Web Development",
        place: "Dicoding Indonesia",
        description: "Sertifikasi kompetensi dasar pemrograman web dan front-end expert.",
      },
      {
        year: "2023",
        title: "Data Analytics Certification",
        place: "Google / Coursera",
        description: "Menyelesaikan kursus profesional analisis data.",
      },
    ],
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">About Me</h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Saya adalah fresh graduate yang memiliki semangat tinggi dalam pengembangan web dan analisis data. Mengkombinasikan logika coding dengan estetika desain untuk menciptakan pengalaman pengguna yang terbaik.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* BAGIAN KIRI: FOTO / STATS */}
          <div className="w-full md:w-1/3">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-slate-100 dark:border-slate-700">
              {/* Gambar ilustrasi coding atau foto casual */}
              <img src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Working" className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500" />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-white font-bold text-lg">Frontend Enthusiast</p>
                <p className="text-slate-300 text-sm">Based in Indonesia</p>
              </div>
            </div>

            {/* Stats Cards Kecil */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-center shadow-sm">
                <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">1+</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">Years Exp</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-center shadow-sm">
                <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">10+</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">Projects</p>
              </div>
            </div>
          </div>

          {/* BAGIAN KANAN: TABS CONTENT */}
          <div className="w-full md:w-2/3">
            {/* Tab Buttons */}
            <div className="flex flex-wrap gap-4 mb-8 border-b border-slate-200 dark:border-slate-700 pb-2">
              {[
                { id: "education", label: "Education", icon: BookOpen },
                { id: "experience", label: "Experience", icon: Briefcase },
                { id: "certifications", label: "Certifications", icon: Award },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 pb-2 text-sm font-semibold transition-all relative
                    ${activeTab === tab.id ? "text-blue-600 dark:text-blue-400" : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"}`}
                >
                  <tab.icon size={18} />
                  {tab.label}
                  {/* Garis Bawah Aktif */}
                  {activeTab === tab.id && <span className="absolute bottom-[-9px] left-0 w-full h-[2px] bg-blue-600 dark:bg-blue-400 rounded-full"></span>}
                </button>
              ))}
            </div>

            {/* Tab Content Area */}
            <div className="space-y-6 animate-fadeIn">
              {aboutData[activeTab].map((item, index) => (
                <div key={index} className="group flex gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                  {/* Icon Bullet */}
                  <div className="mt-1">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-slate-700 flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <Code size={16} />
                    </div>
                  </div>

                  {/* Text Content */}
                  <div>
                    <h4 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors">{item.title}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">
                      {item.place} • {item.year}
                    </p>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
