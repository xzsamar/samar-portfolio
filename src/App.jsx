import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TechEcosystem from "./components/TechEcosystem";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="antialiased">
      <Navbar />

      <main>
        {/* White bg — Hero */}
        <Hero />

        {/* Black bg — About */}
        <About />

        {/* White bg — Tech Ecosystem */}
        <TechEcosystem />

        {/* Black bg — Projects */}
        <Projects />

        {/* White bg — Experience */}
        <Experience />

        {/* Black bg — Skills */}
        <Skills />

        {/* White bg — Certifications */}
        <Certifications />

        {/* Black bg — Contact */}
        <Contact />
      </main>

      {/* Black bg — Footer */}
      <Footer />
    </div>
  );
}

export default App;
