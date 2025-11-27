// src/components/Contact.jsx
import React, { useRef, useState } from "react";
import { Mail, MapPin, Send, Loader2 } from "lucide-react"; // Tambah Loader2
import emailjs from "@emailjs/browser"; // Import EmailJS

const Contact = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false); // State untuk loading

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true); // Mulai loading

    // --- GANTI 3 VARIABEL INI DENGAN ID DARI EMAILJS KAMU ---
    const SERVICE_ID = "service_21mjcwi"; // Ganti dengan Service ID
    const TEMPLATE_ID = "template_qjs26ja"; // Ganti dengan Template ID
    const PUBLIC_KEY = "KexoGGdBuXxG9LK3I"; // Ganti dengan Public Key
    // -------------------------------------------------------

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, {
        publicKey: PUBLIC_KEY,
      })
      .then(
        () => {
          setIsSending(false); // Stop loading
          alert("Pesan berhasil terkirim! Saya akan segera membalasnya.");
          form.current.reset(); // Kosongkan form setelah sukses
        },
        (error) => {
          setIsSending(false); // Stop loading
          console.error("FAILED...", error.text);
          alert("Gagal mengirim pesan. Silakan coba lagi atau hubungi via email langsung.");
        }
      );
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12">
          {/* BAGIAN KIRI: Info Kontak */}
          <div className="flex-1 space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">Let's Work Together</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">Tertarik berkolaborasi atau punya pertanyaan? Jangan ragu untuk menghubungi saya.</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                <div className="w-12 h-12 bg-blue-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Email</p>
                  {/* GANTI EMAIL INI DENGAN EMAIL ASLIMU */}
                  <p className="font-semibold">adimubarok1999@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                <div className="w-12 h-12 bg-blue-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Location</p>
                  <p className="font-semibold">Jakarta, Indonesia</p>
                </div>
              </div>
            </div>
          </div>

          {/* BAGIAN KANAN: Form Input */}
          <div className="flex-1 bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              {/* Input Nama */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Name</label>
                <input
                  type="text"
                  name="name" // Harus sesuai dengan template EmailJS {{name}}
                  placeholder="Nama Lengkap"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 outline-none transition-all"
                  required
                />
              </div>

              {/* Input Email */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
                <input
                  type="email"
                  name="email" // Harus sesuai dengan template EmailJS {{email}}
                  placeholder="contoh@email.com"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 outline-none transition-all"
                  required
                />
              </div>

              {/* Input Pesan */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
                <textarea
                  name="message" // Harus sesuai dengan template EmailJS {{message}}
                  rows="4"
                  placeholder="Tulis pesanmu di sini..."
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 outline-none transition-all resize-none"
                  required
                ></textarea>
              </div>

              {/* Tombol Submit dengan Loading State */}
              <button
                type="submit"
                disabled={isSending} // Disable tombol saat loading
                className={`w-full py-3 font-bold rounded-lg flex items-center justify-center gap-2 transition-all
                  ${isSending ? "bg-blue-400 cursor-not-allowed text-white" : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-blue-600/30"}`}
              >
                {isSending ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Mengirim...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Kirim Pesan
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
