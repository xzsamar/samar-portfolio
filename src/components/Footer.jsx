import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-10 mt-20">

      <div className="max-w-6xl mx-auto px-8">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div>

            <h3 className="font-semibold text-lg">
              Samar Ahmed
            </h3>

            <p className="text-zinc-500 mt-2">
              Full Stack Developer & AI Enthusiast
            </p>

          </div>

          <div className="flex gap-5">

            <a
              href="https://github.com/xzsamar"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-400 transition"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/samar-ahmed009/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-400 transition"
            >
              <FaLinkedin size={22} />
            </a>

          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between gap-4">

          <p className="text-zinc-500 text-sm">
            © 2026 Samar Ahmed. All rights reserved.
          </p>

          <p className="text-zinc-500 text-sm">
            Designed & Developed by Samar Ahmed
          </p>

        </div>

      </div>

    </footer>
  );
}