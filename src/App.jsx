import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechEcosystem from "./components/TechEcosystem";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <TechEcosystem />

        <About />

        <Projects />

        <Experience />

        <Certifications />

        <Skills />

        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;