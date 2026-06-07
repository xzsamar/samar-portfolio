import { motion } from "framer-motion";

const techs = [
  { name: "AI / ML",    x: 0,    y: -170, delay: 0 },
  { name: "React",      x: -155, y: -75,  delay: 0.4 },
  { name: "Node.js",    x: 155,  y: -75,  delay: 0.6 },
  { name: "MongoDB",    x: -195, y: 70,   delay: 0.2 },
  { name: "Python",     x: 195,  y: 70,   delay: 0.8 },
  { name: "Express",    x: -110, y: 170,  delay: 1.0 },
  { name: "Socket.IO",  x: 110,  y: 170,  delay: 0.5 },
  { name: "Java",       x: 0,    y: 215,  delay: 0.3 },
];

export default function TechEcosystem() {
  return (
    <section
      className="bg-white"
      style={{ fontFamily: "'Syne', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto px-8 py-28">

        {/* Label */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-black/20" />
            <span
              className="text-xs tracking-[0.25em] uppercase text-black/35"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              Tech Ecosystem
            </span>
            <span className="w-8 h-px bg-black/20" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Technologies I Work With
          </h2>
        </div>

        {/* Desktop orbit */}
        <div className="hidden md:flex relative h-[520px] items-center justify-center">

          {/* Rings */}
          <div className="absolute w-[360px] h-[360px] rounded-full border border-black/6" />
          <div className="absolute w-[500px] h-[500px] rounded-full border border-black/4" />

          {/* Center */}
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="
              w-28 h-28 rounded-full
              bg-black text-white
              flex items-center justify-center
              text-base font-black tracking-widest
              z-10
            "
          >
            SAMAR
          </motion.div>

          {/* Tech nodes */}
          {techs.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: tech.delay }}
              animate={{
                x: [tech.x, tech.x + 7, tech.x, tech.x - 7, tech.x],
                y: [tech.y - 6, tech.y, tech.y + 6, tech.y, tech.y - 6],
              }}
              // @ts-ignore
              transition2={{
                duration: 5 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ position: "absolute", x: tech.x, y: tech.y }}
              className="
                px-4 py-2 rounded-full
                border border-black/12
                text-xs font-medium text-black/50 bg-white
                hover:border-black hover:text-black
                transition-all duration-200 cursor-default whitespace-nowrap
              "
            >
              {tech.name}
            </motion.div>
          ))}
        </div>

        {/* Mobile grid */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {techs.map((tech) => (
            <div
              key={tech.name}
              className="border border-black/10 rounded-xl p-4 text-center text-sm font-medium text-black/50"
            >
              {tech.name}
            </div>
          ))}
        </div>

        {/* Footer text */}
        <p
          className="text-center text-black/35 max-w-lg mx-auto text-sm leading-loose mt-12 font-light"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Combining modern frontend, backend engineering, databases, real-time
          systems, and artificial intelligence to build scalable software.
        </p>

      </div>
    </section>
  );
}
