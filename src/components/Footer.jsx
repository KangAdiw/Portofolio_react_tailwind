// src/components/Footer.jsx
import React from "react";
import { Github, Linkedin, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold">
            Portofolio<span className="text-blue-500">.</span>
          </h2>
          <p className="text-slate-400 mt-2 text-sm">Building digital experiences with code and creativity.</p>
        </div>

        {/* Social Links */}
        <div className="flex gap-6">
          <a href="#" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform">
            <Github size={24} />
          </a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform">
            <Linkedin size={24} />
          </a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform">
            <Instagram size={24} />
          </a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform">
            <Twitter size={24} />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-500 text-sm">&copy; {new Date().getFullYear()} Adi Mubarok. All rights reserved.</div>
    </footer>
  );
};

export default Footer;
