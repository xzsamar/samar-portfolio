import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="bg-black border-t border-white/6"
      style={{ fontFamily: "'Syne', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto px-8 py-14">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h3 className="font-black text-white tracking-tight text-lg mb-2">
              Samar Ahmed
            </h3>
            <p
              className="text-white/28 text-xs tracking-wider"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              Full Stack Developer & AI Enthusiast
            </p>
          </div>

          <div className="flex gap-6">
            <a
              href="https://github.com/xzsamar"
              target="_blank"
              rel="noreferrer"
              className="text-white/22 hover:text-white transition-colors"
            >
              <FaGithub size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/samar-ahmed009/"
              target="_blank"
              rel="noreferrer"
              className="text-white/22 hover:text-white transition-colors"
            >
              <FaLinkedin size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/6 flex flex-col md:flex-row justify-between gap-4">
          <p
            className="text-white/18 text-xs"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            © 2026 Samar Ahmed. All rights reserved.
          </p>
          <p
            className="text-white/18 text-xs"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            Designed & Developed by Samar Ahmed
          </p>
        </div>

      </div>
    </footer>
  );
}
