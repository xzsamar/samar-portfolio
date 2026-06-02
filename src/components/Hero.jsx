import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* Background Glow */}

      <div className="absolute top-40 left-10 md:left-20 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-20 right-10 md:right-20 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-6xl mx-auto px-6 md:px-8 w-full pt-24 md:pt-28">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-blue-400 mb-4 tracking-[0.2em] text-sm font-medium">
            FULL STACK DEVELOPER • AI BUILDER
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight">
            Samar Ahmed
          </h1>

          <h2 className="text-2xl sm:text-3xl md:text-5xl text-zinc-400 mt-6 max-w-4xl leading-tight">
            Building scalable web applications and
            AI-powered software solutions.
          </h2>

          <p className="mt-8 text-zinc-500 text-base md:text-lg max-w-2xl leading-relaxed">
            Computer Engineering graduate passionate about
            Full Stack Development, Artificial Intelligence,
            and real-time systems. Focused on building impactful
            software that solves real-world problems.
          </p>

          {/* Buttons */}

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="#projects"
              className="
                bg-blue-500
                hover:bg-blue-600
                transition
                px-6
                py-3
                rounded-xl
                font-medium
              "
            >
              View Projects
            </a>

            <a
              href="/Samar_Ahmed_Resume.pdf"
              download
              className="
                border
                border-zinc-700
                hover:border-zinc-500
                transition
                px-6
                py-3
                rounded-xl
                font-medium
              "
            >
              Download Resume
            </a>

          </div>

          {/* Tech Badges */}

          <div className="flex flex-wrap gap-3 mt-12">

            {[
              "React",
              "Node.js",
              "MongoDB",
              "Java",
              "Python",
              "AI/ML",
            ].map((tech) => (
              <span
                key={tech}
                className="
                  px-4
                  py-2
                  rounded-full
                  bg-zinc-900
                  border
                  border-zinc-800
                  text-sm
                  text-zinc-400
                "
              >
                {tech}
              </span>
            ))}

          </div>

          {/* Stats */}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">

            <div>
              <h3 className="text-3xl font-bold">5+</h3>
              <p className="text-zinc-500">Projects</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">2</h3>
              <p className="text-zinc-500">Internships</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">3</h3>
              <p className="text-zinc-500">Certifications</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">2026</h3>
              <p className="text-zinc-500">Graduate</p>
            </div>

          </div>

        </motion.div>

      </div>

      {/* Scroll Indicator */}

      <div className="hidden md:block absolute bottom-10 left-1/2 -translate-x-1/2">

        <div
          className="
            w-6
            h-10
            border
            border-zinc-600
            rounded-full
            flex
            justify-center
          "
        >
          <div
            className="
              w-1
              h-2
              bg-zinc-400
              rounded-full
              mt-2
              animate-bounce
            "
          />
        </div>

      </div>

    </section>
  );
}