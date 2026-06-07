import { motion } from "framer-motion";

const techStack = ["React", "Node.js", "MongoDB", "Java", "Python", "AI / ML"];

const stats = [
  { num: "5+",   label: "Projects" },
  { num: "2",    label: "Internships" },
  { num: "3",    label: "Certifications" },
  { num: "2026", label: "Graduate" },
];

export default function Hero() {
  return (
    <section
      className="min-h-screen flex items-center bg-white relative"
      style={{ fontFamily: "'Syne', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8 w-full pt-32 pb-24">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "4rem" }}
        >
          <span style={{ width: "2.5rem", height: "1px", background: "rgba(0,0,0,0.25)", flexShrink: 0 }} />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(0,0,0,0.38)" }}>
            Full Stack Developer · AI Builder
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          style={{ fontSize: "clamp(3.8rem,10vw,8.5rem)", fontWeight: 900, lineHeight: 0.92, letterSpacing: "-0.04em", color: "#000", marginBottom: "3rem" }}
        >
          Samar<br />Ahmed
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(1rem,2.2vw,1.3rem)", color: "rgba(0,0,0,0.42)", maxWidth: "520px", lineHeight: 1.85, fontWeight: 300, marginBottom: "3.5rem" }}
        >
          Building scalable web applications and AI-powered software
          that solves real-world problems.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginBottom: "3.5rem" }}
        >
          <a
            href="#projects"
            style={{ background: "#000", color: "#fff", padding: "1rem 2.2rem", borderRadius: "999px", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.05em", textDecoration: "none", transition: "background 0.2s", border: "1px solid #000", display: "inline-block" }}
            onMouseOver={e => e.currentTarget.style.background = "rgba(0,0,0,0.75)"}
            onMouseOut={e => e.currentTarget.style.background = "#000"}
          >
            View Projects
          </a>
          <a
            href="/Samar_Ahmed_Resume.pdf"
            download
            style={{ background: "transparent", color: "#000", padding: "1rem 2.2rem", borderRadius: "999px", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.05em", textDecoration: "none", border: "1px solid rgba(0,0,0,0.2)", display: "inline-block", transition: "all 0.2s" }}
            onMouseOver={e => { e.currentTarget.style.background = "#000"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "#000"; }}
            onMouseOut={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#000"; e.currentTarget.style.borderColor = "rgba(0,0,0,0.2)"; }}
          >
            Download Resume
          </a>
        </motion.div>

        {/* Tech Chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", marginBottom: "4rem" }}
        >
          {techStack.map((t) => (
            <span
              key={t}
              style={{ fontFamily: "'Space Mono', monospace", padding: "0.5rem 1.2rem", borderRadius: "999px", border: "1px solid rgba(0,0,0,0.12)", fontSize: "0.72rem", color: "rgba(0,0,0,0.38)", letterSpacing: "0.05em", cursor: "default" }}
            >
              {t}
            </span>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "2rem", borderTop: "1px solid rgba(0,0,0,0.08)", paddingTop: "3rem", maxWidth: "520px" }}
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div style={{ fontSize: "2rem", fontWeight: 900, color: "#000", letterSpacing: "-0.03em", marginBottom: "0.4rem" }}>
                {s.num}
              </div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: "rgba(0,0,0,0.32)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.6rem" }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.2em", color: "rgba(0,0,0,0.2)", textTransform: "uppercase" }}>
          Scroll
        </span>
        <div style={{ width: "1px", height: "3.5rem", background: "linear-gradient(to bottom, rgba(0,0,0,0.15), transparent)" }} />
      </div>
    </section>
  );
}
