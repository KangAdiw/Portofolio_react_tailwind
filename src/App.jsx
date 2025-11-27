import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import About from "./components/About";

function App() {
  return (
    <div className="font-sans antialiased text-slate-800 bg-slate-50 dark:bg-slate-900 dark:text-slate-100 min-h-screen transition-colors duration-300">
      {/* Pasang Navbar di sini */}
      <Navbar />

      <main>
        <Hero />
        <TechStack />

        <About />

        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
