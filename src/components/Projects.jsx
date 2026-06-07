import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import projects from "../data/projects";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others   = projects.filter((p) => !p.featured);

  return (
    <section id="projects" style={{ background: "#000", color: "#fff", fontFamily: "'Syne', sans-serif" }}>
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
            01 / Projects
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 900, letterSpacing: "-0.03em", marginBottom: "5rem", color: "#fff" }}
        >
          Selected Work
        </motion.h2>

        {/* ── Featured Projects ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6rem", marginBottom: "6rem", paddingBottom: "6rem", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          {featured.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="project-featured-row"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "4rem",
                alignItems: "center",
              }}
            >
              {/* Image — fixed height container so image always shows fully */}
              <div style={{
                order: index % 2 === 1 ? 2 : 1,
                borderRadius: "1.25rem",
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)",
                width: "100%",
                height: "280px",
                position: "relative",
              }}>
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top center",
                    }}
                  />
                ) : (
                  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: "3rem", opacity: 0.1 }}>◻</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div style={{ order: index % 2 === 1 ? 1 : 2 }}>
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "0.65rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "999px",
                  padding: "0.4rem 1rem",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  marginBottom: "1.75rem",
                }}>
                  ★ Featured Project
                </div>

                <h3 style={{ fontSize: "clamp(1.4rem,2.5vw,1.9rem)", fontWeight: 900, letterSpacing: "-0.02em", marginBottom: "1.25rem", lineHeight: 1.2 }}>
                  {project.title}
                </h3>

                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.42)", lineHeight: 1.9, fontWeight: 300, marginBottom: "1.75rem" }}>
                  {project.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2.25rem" }}>
                  {project.tech.map((t, i) => (
                    <span key={i} style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.68rem", padding: "0.4rem 1rem", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.38)" }}>
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.85rem", fontWeight: 500, transition: "color 0.2s" }}
                  onMouseOver={e => e.currentTarget.style.color = "#fff"}
                  onMouseOut={e => e.currentTarget.style.color = "rgba(255,255,255,0.5)"}
                >
                  <FaGithub size={14} /> View Source Code →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Other Projects ── */}
        <div>
          <h3 style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", marginBottom: "2.5rem" }}>
            Other Projects
          </h3>

          <div
            className="other-projects-grid"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}
          >
            {others.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1.25rem", padding: "2.25rem", transition: "border-color 0.3s", display: "flex", flexDirection: "column" }}
                onMouseOver={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.22)"}
                onMouseOut={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"}
              >
                <h4 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem" }}>{project.title}</h4>

                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "rgba(255,255,255,0.42)", lineHeight: 1.8, fontWeight: 300, marginBottom: "1.75rem" }}>
                  {project.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.75rem" }}>
                  {project.tech.map((t, i) => (
                    <span key={i} style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", padding: "0.35rem 0.8rem", borderRadius: "999px", background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.32)" }}>
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.78rem", color: "rgba(255,255,255,0.32)", textDecoration: "none", transition: "color 0.2s", marginTop: "auto" }}
                  onMouseOver={e => e.currentTarget.style.color = "rgba(255,255,255,0.75)"}
                  onMouseOut={e => e.currentTarget.style.color = "rgba(255,255,255,0.32)"}
                >
                  <FaGithub size={12} /> View Source Code →
                </a>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Mobile responsive */}
      <style>{`
        @media (max-width: 768px) {
          .project-featured-row {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .project-featured-row > div {
            order: unset !important;
          }
          .other-projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
