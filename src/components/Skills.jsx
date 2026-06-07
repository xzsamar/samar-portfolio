import { motion } from "framer-motion";

const skills = {
  Frontend:  ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  Backend:   ["Node.js", "Express.js", "REST APIs", "Socket.IO"],
  Database:  ["MongoDB", "SQL"],
  Languages: ["Java", "Python", "C"],
  "AI & ML": ["Machine Learning", "Deep Learning", "Computer Vision"],
  Tools:     ["Git", "GitHub", "VS Code"],
};

export default function Skills() {
  return (
    <section id="skills" style={{ background: "#000", color: "#fff", fontFamily: "'Syne', sans-serif" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "8rem 2rem" }}>

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}
        >
          <span style={{ width: "2.5rem", height: "1px", background: "rgba(255,255,255,0.2)", flexShrink: 0 }} />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.32)" }}>
            03 / Skills
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 900, letterSpacing: "-0.03em", marginBottom: "4rem", color: "#fff" }}
        >
          Technologies I Work With
        </motion.h2>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.25rem",
        }}>
          {Object.entries(skills).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              style={{
                border: "1px solid rgba(255,255,255,0.09)",
                borderRadius: "1.25rem",
                padding: "2rem",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              {/* Category label */}
              <p style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.65rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.28)",
                marginBottom: "1.25rem",
              }}>
                {category}
              </p>

              {/* Pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                {items.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "0.72rem",
                      padding: "0.45rem 1rem",
                      borderRadius: "999px",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "rgba(255,255,255,0.45)",
                      cursor: "default",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
