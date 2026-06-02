import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/30 border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-8 py-5 flex justify-between items-center">

        <h1 className="font-bold text-xl tracking-wide">
          SA
        </h1>

        <div className="hidden md:flex gap-8 text-zinc-400">

          <a href="#projects" className="hover:text-white transition">
            Projects
          </a>

          <a href="#experience" className="hover:text-white transition">
            Experience
          </a>

          <a href="#skills" className="hover:text-white transition">
            Skills
          </a>

          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>

        </div>

        <div className="flex gap-4">

          <a
            href="https://github.com/xzsamar"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub
              size={22}
              className="hover:text-blue-400 transition"
            />
          </a>

          <a
            href="https://www.linkedin.com/in/samar-ahmed009/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin
              size={22}
              className="hover:text-blue-400 transition"
            />
          </a>

        </div>

      </div>
    </nav>
  );
}