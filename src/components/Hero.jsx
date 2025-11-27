// src/components/Hero.jsx
import React, { useState, useEffect } from "react";
import { Download, Send, Github, Linkedin } from "lucide-react";

const Hero = () => {
  // 1. GANTI INI DENGAN USERNAME GITHUB KAMU
  const githubUsername = "KangAdiw"; // Contoh: ganti 'facebook' dengan username kamu

  // State untuk menyimpan data profile
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // 2. Fetch Data dari GitHub API saat component di-load
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch(`https://api.github.com/users/${githubUsername}`);
        const data = await response.json();
        setProfile(data);
        setLoading(false);
      } catch (error) {
        console.error("Gagal mengambil data GitHub:", error);
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Tampilan Loading sementara (Skeleton sederhana)
  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="text-blue-600 font-semibold animate-pulse">Loading GitHub Data...</div>
      </section>
    );
  }

  return (
    <section id="home" className="min-h-screen flex items-center bg-slate-50 dark:bg-slate-900 pt-20 md:pt-0">
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* KOLOM KIRI: TEKS */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-600 text-sm font-semibold tracking-wide mb-2">Front-End Developer</span>

          <h1 className="text-4xl md:text-6xl font-bold  text-slate-800 dark:text-white leading-tight">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              {/* Menggunakan Nama dari GitHub, jika null pakai fallback */}
              {profile?.name || githubUsername}
            </span>
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-lg mx-auto md:mx-0 leading-relaxed">
            {/* Menggunakan Bio dari GitHub */}
            {profile?.bio || "Saya seorang developer yang hobi ngoding dan membangun web modern."}
          </p>

          {/* Tombol CTA */}
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <a
              href="#contact" // <-- Arahkan ke ID section Contact
              className="px-8 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20 cursor-pointer"
            >
              <Send size={20} />
              Hire Me
            </a>

            {/* Link CV: Bisa diarahkan ke Website/Blog yang ada di profil GitHub */}
            {/* TOMBOL DOWNLOAD CV */}
            <a
              href="/CV_AdiMubarok.pdf" // Pastikan nama file SAMA PERSIS dengan di folder public
              download="CV_AdiMubarok_Frontend.pdf" // Nama file saat didownload oleh user
              className="px-8 py-3 rounded-full border-2 border-slate-300 text-slate-700 font-medium hover:border-blue-600 hover:text-blue-600 transition-all flex items-center gap-2 bg-white dark:bg-slate-800 dark:text-white dark:border-slate-700 cursor-pointer"
            >
              <Download size={20} />
              Download CV
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center md:justify-start gap-6 pt-4 text-slate-500">
            {/* Link Icon GitHub langsung ke profil */}
            <a href={profile?.html_url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors transform hover:scale-110">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/adi-mubarok-a03038319/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors transform hover:scale-110">
              <Linkedin size={24} />
            </a>
          </div>
        </div>

        {/* KOLOM KANAN: GAMBAR DARI GITHUB */}

        <div className="flex-1 w-72 md:w-full md:max-w-md relative flex justify-center">
          {/* Decorative Blob */}
          <div className="absolute top-0 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>

          {/* Main Image Container */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white rotate-3 hover:rotate-0 transition-all duration-500 cursor-pointer">
            <img
              // MENGAMBIL FOTO DARI GITHUB
              src={profile?.avatar_url}
              alt={profile?.name}
              className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
