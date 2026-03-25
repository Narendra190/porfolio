"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const styles: { [key: string]: React.CSSProperties } = {
    footer: {
      borderTop: "1.5px solid #000000",
      padding: "30px 24px",
      backgroundColor: "#ffffff",
      display: "flex",
      justifyContent: "center",
    },
    container: {
      maxWidth: "1100px",
      width: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "14px",
      textAlign: "center",
    },
    name: {
      fontSize: "16px",
      fontWeight: 600,
      color: "#000000",
      letterSpacing: "0.5px",
    },
    role: {
      fontSize: "14px",
      color: "#555555",
    },
    socials: {
      display: "flex",
      gap: "18px",
      marginTop: "6px",
    },
    icon: {
      fontSize: "20px",
      color: "#000000",
      cursor: "pointer",
      transition: "transform 0.3s ease",
    },
    copyright: {
      fontSize: "13px",
      color: "#777777",
      marginTop: "10px",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        
        <div style={styles.name}>Narendra Gokeda</div>
        <div style={styles.role}>
          B.Tech CSE (Artificial Intelligence) | AI / ML Enthusiast
        </div>

        <div style={styles.socials}>
          <a href="https://github.com/" target="_blank">
            <FaGithub
              style={styles.icon}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.2)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            />
          </a>

          <a href="https://www.linkedin.com/" target="_blank">
            <FaLinkedin
              style={styles.icon}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.2)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            />
          </a>
        </div>

        <div style={styles.copyright}>
          © {new Date().getFullYear()} Narendra Gokeda. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
