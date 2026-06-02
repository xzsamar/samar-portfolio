import { motion } from "framer-motion";

const techs = [
  { name: "AI / ML", x: 0, y: -180, move: 12 },

  { name: "React", x: -180, y: -80, move: 10 },
  { name: "Node.js", x: 180, y: -80, move: 10 },

  { name: "MongoDB", x: -220, y: 80, move: 10 },
  { name: "Python", x: 220, y: 80, move: 10 },

  { name: "Express", x: -130, y: 180, move: 8 },
  { name: "Socket.IO", x: 130, y: 180, move: 8 },

  { name: "Java", x: 0, y: 230, move: 12 },
];

export default function TechEcosystem() {
  return (
    <section className="max-w-6xl mx-auto px-6 md:px-8 py-24">

      <p className="text-blue-400 mb-3 tracking-wider text-center">
        TECH ECOSYSTEM
      </p>

      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 md:mb-20">
        Technologies I Work With
      </h2>

      {/* DESKTOP VERSION */}

      <div className="hidden md:flex relative h-[600px] items-center justify-center">

        {/* Glow */}

        <div
          className="
            absolute
            w-[550px]
            h-[550px]
            rounded-full
            bg-blue-500/5
            blur-3xl
          "
        />

        {/* Outer Ring */}

        <div
          className="
            absolute
            w-[500px]
            h-[500px]
            rounded-full
            border
            border-blue-500/20
          "
        />

        {/* Inner Ring */}

        <div
          className="
            absolute
            w-[320px]
            h-[320px]
            rounded-full
            border
            border-zinc-800
          "
        />

        {/* Center Node */}

        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            boxShadow: [
              "0 0 20px rgba(59,130,246,0.3)",
              "0 0 40px rgba(59,130,246,0.5)",
              "0 0 20px rgba(59,130,246,0.3)",
            ],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
          className="
            w-32
            h-32
            rounded-full
            bg-zinc-900
            border
            border-blue-500/30
            flex
            items-center
            justify-center
            text-2xl
            font-bold
            z-10
          "
        >
          SAMAR
        </motion.div>

        {/* Tech Nodes */}

        {techs.map((tech, index) => (
          <motion.div
            key={index}
            initial={{
              x: tech.x,
              y: tech.y,
            }}
            animate={{
              x: [
                tech.x,
                tech.x + tech.move,
                tech.x,
                tech.x - tech.move,
                tech.x,
              ],
              y: [
                tech.y - tech.move,
                tech.y,
                tech.y + tech.move,
                tech.y,
                tech.y - tech.move,
              ],
            }}
            transition={{
              duration: 5 + index * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute
              px-5
              py-2.5
              rounded-full
              bg-zinc-900
              border
              border-zinc-800
              text-zinc-300
              text-sm
              shadow-lg
              hover:border-blue-500
              hover:text-white
              hover:scale-110
              transition-all
              duration-300
              cursor-default
            "
          >
            {tech.name}
          </motion.div>
        ))}
      </div>

      {/* MOBILE VERSION */}

      <div className="grid grid-cols-2 gap-4 md:hidden mt-10">

        {techs.map((tech) => (
          <div
            key={tech.name}
            className="
              bg-zinc-900
              border
              border-zinc-800
              rounded-xl
              p-4
              text-center
              text-sm
              text-zinc-300
            "
          >
            {tech.name}
          </div>
        ))}

      </div>

      <p className="text-center text-zinc-500 max-w-2xl mx-auto leading-relaxed mt-12">
        Combining modern frontend development, backend engineering,
        databases, real-time systems, and artificial intelligence
        to build scalable and impactful software solutions.
      </p>

    </section>
  );
}