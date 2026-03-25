"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const styles: { [key: string]: React.CSSProperties } = {
    navbar: {
      position: "fixed",
      top: 0,
      width: "100%",
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #e5e7eb",
      zIndex: 1000,
    },
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "14px 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    logo: {
      fontSize: "22px",
      fontWeight: 700,
      letterSpacing: "1px",
      color: "#000000",
    },
    center: {
      display: "flex",
      gap: "26px",
      fontSize: "13px",
      letterSpacing: "1.2px",
    },
    link: {
      textDecoration: "none",
      color: "#111827",
      fontWeight: 500,
    },
    right: {
      display: "flex",
      alignItems: "center",
      gap: "18px",
    },
    resumeBtn: {
      padding: "10px 20px",
      borderRadius: "999px",
      border: "1.5px solid #111827",
      background: "transparent",
      fontSize: "12px",
      fontWeight: 600,
      letterSpacing: "1px",
      cursor: "pointer",
      color: "#111827",
    },
    icon: {
      fontSize: "18px",
      color: "#111827",
      cursor: "pointer",
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        
        {/* Left */}
        <div style={styles.logo}>NARENDRA</div>

        {/* Center */}
        <div style={styles.center}>
          <a href="#home" style={styles.link}>HOME</a>
          <a href="#skills" style={styles.link}>SKILLS</a>
          <a href="#projects" style={styles.link}>PROJECTS</a>
          <a href="#experience" style={styles.link}>EXPERIENCE</a>
          <a href="#achievements" style={styles.link}>ACHIEVEMENTS</a>
          <a href="#contact" style={styles.link}>CONTACT</a>
        </div>

        {/* Right */}
        <div style={styles.right}>
          <a
            href="/Narendra_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.resumeBtn}
          >
            GET MY RESUME
          </a>

          <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
            <FaGithub style={styles.icon} />
          </a>

          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin style={styles.icon} />
          </a>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
