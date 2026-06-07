import { motion } from "framer-motion";

const certifications = [
  {
    title: "IBM AI Fundamentals",
    issuer: "IBM",
    tag: "Artificial Intelligence",
  },
  {
    title: "Build a Computer Vision App with Azure Cognitive Services",
    issuer: "Microsoft Azure",
    tag: "Cloud · Vision · AI",
  },
  {
    title: "Tata Group Data Analytics Simulation",
    issuer: "Tata Group",
    tag: "Data Analytics",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" style={{ background: "#fff", fontFamily: "'Syne', sans-serif" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "8rem 2rem" }}>

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}
        >
          <span style={{ width: "2.5rem", height: "1px", background: "rgba(0,0,0,0.2)", flexShrink: 0 }} />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(0,0,0,0.32)" }}>
            Certifications
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 900, letterSpacing: "-0.03em", marginBottom: "4rem", color: "#000" }}
        >
          Certifications & Learning
        </motion.h2>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.25rem",
        }}>
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              style={{
                border: "1px solid rgba(0,0,0,0.09)",
                borderRadius: "1.25rem",
                padding: "2rem",
                background: "#fff",
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
                transition: "border-color 0.3s",
              }}
              onMouseOver={e => e.currentTarget.style.borderColor = "rgba(0,0,0,0.22)"}
              onMouseOut={e => e.currentTarget.style.borderColor = "rgba(0,0,0,0.09)"}
            >
              {/* Issuer badge */}
              <span style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.68rem",
                color: "rgba(0,0,0,0.42)",
                background: "rgba(0,0,0,0.04)",
                borderRadius: "999px",
                padding: "0.35rem 0.9rem",
                width: "fit-content",
                letterSpacing: "0.05em",
              }}>
                {cert.issuer}
              </span>

              {/* Title */}
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#000", lineHeight: 1.45 }}>
                {cert.title}
              </h3>

              {/* Tag */}
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.68rem", color: "rgba(0,0,0,0.28)", marginTop: "auto" }}>
                {cert.tag}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
