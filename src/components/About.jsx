import { motion } from "framer-motion";

const highlights = [
  { icon: "🎓", title: "Computer Engineering", sub: "Graduated 2026" },
  { icon: "💼", title: "2 Internships",         sub: "Skill Sync · Inlighn Global Tech" },
  { icon: "📍", title: "Mangalore, Karnataka",  sub: "Open to remote & relocation" },
  { icon: "🚀", title: "Open to Opportunities", sub: "Full Stack · Software · AI" },
];

export default function About() {
  return (
    <section style={{ background: "#000", color: "#fff", fontFamily: "'Syne', sans-serif" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "8rem 2rem" }}>

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "4rem" }}
        >
          <span style={{ width: "2.5rem", height: "1px", background: "rgba(255,255,255,0.2)", flexShrink: 0 }} />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.32)" }}>
            About Me
          </span>
        </motion.div>

        {/* Two column layout */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "start",
        }}
          className="about-grid"
        >
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "2.5rem", color: "#fff" }}>
              Building Software<br />That Matters
            </h2>

            <blockquote style={{
              fontFamily: "'DM Sans', sans-serif",
              borderLeft: "2px solid rgba(255,255,255,0.18)",
              paddingLeft: "1.5rem",
              marginBottom: "2.5rem",
              fontStyle: "italic",
              color: "rgba(255,255,255,0.55)",
              fontSize: "1rem",
              lineHeight: 1.85,
            }}>
              "I believe great software is built at the intersection of clean engineering and thoughtful design."
            </blockquote>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {[
                <span>I'm a <strong style={{ color: "#fff", fontWeight: 500 }}>Computer Engineering graduate</strong> with a strong interest in Full Stack Development and Artificial Intelligence.</span>,
                "My experience spans AI-powered systems, real-time communication platforms, task management applications, and data-driven web solutions.",
                "I enjoy transforming ideas into reliable software through clean architecture, modern technologies, and continuous learning.",
              ].map((text, i) => (
                <p key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", color: "rgba(255,255,255,0.42)", lineHeight: 1.9, fontWeight: 300 }}>
                  {text}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right — highlight cards in 2x2 grid */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }}
          >
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                style={{
                  border: "1px solid rgba(255,255,255,0.09)",
                  borderRadius: "1.25rem",
                  padding: "1.75rem",
                  background: "rgba(255,255,255,0.02)",
                  transition: "border-color 0.3s",
                }}
                onMouseOver={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.22)"}
                onMouseOut={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)"}
              >
                <div style={{ fontSize: "1.6rem", marginBottom: "1rem" }}>{h.icon}</div>
                <div style={{ fontWeight: 700, fontSize: "0.88rem", color: "#fff", marginBottom: "0.5rem", lineHeight: 1.3 }}>{h.title}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.64rem", color: "rgba(255,255,255,0.3)", lineHeight: 1.6 }}>{h.sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>

      {/* Mobile responsive style */}
      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </section>
  );
}
