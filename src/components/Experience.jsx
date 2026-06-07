import { motion } from "framer-motion";

const experiences = [
  {
    role: "Full Stack Development Intern",
    company: "Skill Sync",
    location: "Bangalore",
    period: "Jan 2026 – May 2026",
    summary:
      "Worked on the development of a full-stack Project Management Tool using the MERN stack. Contributed to both frontend and backend development, implementing secure authentication and real-time features.",
    bullets: [
      "Developed responsive frontend interfaces using React.js for project tracking and task management.",
      "Built RESTful APIs using Node.js and Express.js for seamless frontend-backend communication.",
      "Integrated MongoDB for efficient storage and retrieval of user and project data.",
      "Implemented JWT-based authentication and protected routes to ensure application security.",
      "Worked with Socket.IO to enable real-time collaboration features.",
      "Performed API testing, debugging, and deployment using GitHub and Render.",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Socket.IO"],
  },
  {
    role: "Web Development Intern",
    company: "Inlighn Global Tech",
    location: "Bangalore",
    period: "Jul 2025 – Aug 2025",
    summary:
      "Worked on real-world web development projects using React and modern frontend technologies. Focused on performance optimization, API integration, and responsive UI development.",
    bullets: [
      "Developed interactive user interfaces using React.js and modern JavaScript.",
      "Integrated REST APIs and handled dynamic data rendering within applications.",
      "Collaborated using Git and GitHub version control workflows.",
      "Optimized frontend performance and improved overall user experience.",
      "Ensured responsive design and cross-browser compatibility.",
    ],
    tech: ["React", "JavaScript", "REST APIs", "Git", "Frontend Dev"],
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{ background: "#fff", fontFamily: "'Syne', sans-serif" }}>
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
            02 / Experience
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 900, letterSpacing: "-0.03em", marginBottom: "4rem", color: "#000" }}
        >
          Professional Experience
        </motion.h2>

        {/* Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{
                border: "1px solid rgba(0,0,0,0.1)",
                borderRadius: "1.25rem",
                padding: "2.5rem",
                background: "#fff",
              }}
            >
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1.75rem" }}>
                <div>
                  <h3 style={{ fontSize: "1.35rem", fontWeight: 900, letterSpacing: "-0.02em", color: "#000", marginBottom: "0.5rem" }}>
                    {exp.role}
                  </h3>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", color: "rgba(0,0,0,0.4)", letterSpacing: "0.08em" }}>
                    {exp.company} · {exp.location}
                  </p>
                </div>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", color: "rgba(0,0,0,0.32)", border: "1px solid rgba(0,0,0,0.1)", borderRadius: "999px", padding: "0.35rem 1rem", whiteSpace: "nowrap" }}>
                  {exp.period}
                </span>
              </div>

              {/* Summary */}
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "rgba(0,0,0,0.5)", lineHeight: 1.9, fontWeight: 300, marginBottom: "1.75rem", maxWidth: "680px" }}>
                {exp.summary}
              </p>

              {/* Bullets */}
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.85rem", marginBottom: "2rem" }}>
                {exp.bullets.map((b, i) => (
                  <li key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "rgba(0,0,0,0.48)", lineHeight: 1.7, fontWeight: 300, display: "flex", gap: "0.85rem", alignItems: "flex-start" }}>
                    <span style={{ color: "rgba(0,0,0,0.22)", fontSize: "0.75rem", marginTop: "0.2rem", flexShrink: 0 }}>→</span>
                    {b}
                  </li>
                ))}
              </ul>

              {/* Tech tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(0,0,0,0.07)" }}>
                {exp.tech.map((t) => (
                  <span key={t} style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", color: "rgba(0,0,0,0.45)", background: "rgba(0,0,0,0.04)", borderRadius: "999px", padding: "0.4rem 1rem" }}>
                    {t}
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
