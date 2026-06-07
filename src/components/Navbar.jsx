import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const links = ["Projects", "Experience", "Skills", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on link click
  const handleLink = () => setMenuOpen(false);

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        fontFamily: "'Syne', sans-serif",
        background: scrolled ? "rgba(255,255,255,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.07)" : "1px solid transparent",
        transition: "all 0.4s",
        padding: scrolled ? "1.1rem 0" : "1.5rem 0",
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>

          {/* Logo */}
          <a href="#" style={{ fontWeight: 900, fontSize: "1.1rem", letterSpacing: "-0.02em", color: "#000", textDecoration: "none" }}>
            SA
          </a>

          {/* Desktop nav links */}
          <div style={{ display: "flex", gap: "2.5rem" }} className="hidden md:flex">
            {links.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}
                style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(0,0,0,0.38)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseOver={e => e.currentTarget.style.color = "#000"}
                onMouseOut={e => e.currentTarget.style.color = "rgba(0,0,0,0.38)"}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Right: socials + hamburger */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
            <a href="https://github.com/xzsamar" target="_blank" rel="noreferrer" style={{ color: "rgba(0,0,0,0.32)", transition: "color 0.2s" }}
              onMouseOver={e => e.currentTarget.style.color = "#000"}
              onMouseOut={e => e.currentTarget.style.color = "rgba(0,0,0,0.32)"}
            >
              <FaGithub size={17} />
            </a>
            <a href="https://www.linkedin.com/in/samar-ahmed009/" target="_blank" rel="noreferrer" style={{ color: "rgba(0,0,0,0.32)", transition: "color 0.2s" }}
              onMouseOver={e => e.currentTarget.style.color = "#000"}
              onMouseOut={e => e.currentTarget.style.color = "rgba(0,0,0,0.32)"}
            >
              <FaLinkedin size={17} />
            </a>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden"
              style={{ background: "none", border: "none", cursor: "pointer", padding: "0.25rem", display: "flex", flexDirection: "column", gap: "5px" }}
              aria-label="Toggle menu"
            >
              <span style={{ display: "block", width: "22px", height: "1.5px", background: "#000", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(4.5px, 4.5px)" : "none" }} />
              <span style={{ display: "block", width: "22px", height: "1.5px", background: "#000", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
              <span style={{ display: "block", width: "22px", height: "1.5px", background: "#000", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(4.5px, -4.5px)" : "none" }} />
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 99,
          background: "#fff",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          gap: "2.5rem",
          fontFamily: "'Syne', sans-serif",
        }}>
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={handleLink}
              style={{ fontSize: "2rem", fontWeight: 900, color: "#000", textDecoration: "none", letterSpacing: "-0.02em", transition: "opacity 0.2s" }}
              onMouseOver={e => e.currentTarget.style.opacity = "0.4"}
              onMouseOut={e => e.currentTarget.style.opacity = "1"}
            >
              {item}
            </a>
          ))}
          <div style={{ display: "flex", gap: "1.5rem", marginTop: "1rem" }}>
            <a href="https://github.com/xzsamar" target="_blank" rel="noreferrer" style={{ color: "rgba(0,0,0,0.4)" }}>
              <FaGithub size={22} />
            </a>
            <a href="https://www.linkedin.com/in/samar-ahmed009/" target="_blank" rel="noreferrer" style={{ color: "rgba(0,0,0,0.4)" }}>
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
