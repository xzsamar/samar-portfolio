import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const connectLinks = [
  { label: "GitHub",   sub: "github.com/xzsamar",           href: "https://github.com/xzsamar",                    icon: <FaGithub size={15} /> },
  { label: "LinkedIn", sub: "samar-ahmed009",                href: "https://www.linkedin.com/in/samar-ahmed009/",    icon: <FaLinkedin size={15} /> },
  { label: "Email",    sub: "samarahmed200409@gmail.com",    href: "mailto:samarahmed200409@gmail.com",              icon: <span style={{ fontSize: "0.95rem" }}>✉</span> },
];

export default function Contact() {
  return (
    <section id="contact" style={{ background: "#000", color: "#fff", fontFamily: "'Syne', sans-serif" }}>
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
            04 / Contact
          </span>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "4rem", alignItems: "start" }}>

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <h2 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "2rem", color: "#fff" }}>
              Let's Build<br />Something Together
            </h2>

            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", color: "rgba(255,255,255,0.4)", lineHeight: 1.9, fontWeight: 300, marginBottom: "2.5rem", maxWidth: "420px" }}>
              I'm currently open to Full Stack Developer, Software Engineer, and AI-related
              opportunities. Whether you have a job offer, project idea, or just want to
              connect — I'd love to hear from you.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginBottom: "2.5rem" }}>
              {[
                { icon: "✉", text: "samarahmed200409@gmail.com" },
                { icon: "◎", text: "Mangalore, Karnataka, India" },
              ].map((d) => (
                <div key={d.text} style={{ display: "flex", alignItems: "center", gap: "0.85rem", fontFamily: "'Space Mono', monospace", fontSize: "0.75rem", color: "rgba(255,255,255,0.35)" }}>
                  <span style={{ color: "rgba(255,255,255,0.2)" }}>{d.icon}</span>
                  {d.text}
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
              <a
                href="mailto:samarahmed200409@gmail.com?subject=Opportunity%20for%20Samar%20Ahmed"
                style={{ background: "#fff", color: "#000", padding: "0.95rem 2rem", borderRadius: "999px", fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.05em", textDecoration: "none", border: "1px solid #fff", transition: "background 0.2s" }}
                onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,0.85)"}
                onMouseOut={e => e.currentTarget.style.background = "#fff"}
              >
                Say Hello →
              </a>
              <a
                href="https://www.linkedin.com/in/samar-ahmed009/"
                target="_blank"
                rel="noreferrer"
                style={{ background: "transparent", color: "rgba(255,255,255,0.65)", padding: "0.95rem 2rem", borderRadius: "999px", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.05em", textDecoration: "none", border: "1px solid rgba(255,255,255,0.18)", transition: "all 0.2s" }}
                onMouseOver={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)"; e.currentTarget.style.color = "#fff"; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)"; e.currentTarget.style.color = "rgba(255,255,255,0.65)"; }}
              >
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right: connect card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1.25rem", padding: "2.5rem" }}
          >
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", marginBottom: "2rem" }}>
              Find me online
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {connectLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: "1.1rem", padding: "1.1rem 1.25rem", borderRadius: "0.85rem", border: "1px solid rgba(255,255,255,0.07)", textDecoration: "none", transition: "all 0.2s" }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "transparent"; }}
                >
                  <span style={{ color: "rgba(255,255,255,0.3)" }}>{link.icon}</span>
                  <div>
                    <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "rgba(255,255,255,0.78)", marginBottom: "0.2rem" }}>{link.label}</div>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.68rem", color: "rgba(255,255,255,0.28)" }}>{link.sub}</div>
                  </div>
                  <span style={{ marginLeft: "auto", color: "rgba(255,255,255,0.2)", fontSize: "0.8rem" }}>→</span>
                </a>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
