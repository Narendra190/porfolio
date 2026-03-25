"use client";

import { FaEnvelope, FaPhoneAlt, FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  const styles: { [key: string]: React.CSSProperties } = {
    section: {
      minHeight: "100vh",
      padding: "100px 24px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#ffffff",
    },
    container: {
      maxWidth: "900px",
      width: "100%",
    },
    title: {
      fontSize: "36px",
      fontWeight: 700,
      textAlign: "center",
      marginBottom: "12px",
      color: "#000000",
    },
    subtitle: {
      textAlign: "center",
      fontSize: "16px",
      color: "#555555",
      marginBottom: "60px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "40px",
    },
    card: {
      border: "1.5px solid #000000",
      borderRadius: "16px",
      padding: "30px",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
    },
    cardTitle: {
      fontSize: "18px",
      fontWeight: 600,
      marginBottom: "20px",
      color: "#000000",
    },
    infoItem: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      fontSize: "15px",
      color: "#555555",
      marginBottom: "16px",
    },
    icon: {
      color: "#000000",
      fontSize: "18px",
    },
    link: {
      textDecoration: "none",
      color: "#000000",
      fontWeight: 500,
    },
    formGroup: {
      marginBottom: "16px",
    },
    input: {
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "1.5px solid #000000",
      fontSize: "14px",
      outline: "none",
    },
    textarea: {
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "1.5px solid #000000",
      fontSize: "14px",
      resize: "none",
      outline: "none",
    },
    button: {
      marginTop: "10px",
      padding: "12px 22px",
      borderRadius: "999px",
      border: "none",
      backgroundColor: "#000000",
      color: "#ffffff",
      fontSize: "14px",
      fontWeight: 600,
      cursor: "pointer",
    },
    socials: {
      display: "flex",
      gap: "18px",
      marginTop: "20px",
    },
    socialIcon: {
      fontSize: "22px",
      color: "#000000",
      cursor: "pointer",
    },
  };

  return (
    <section id="contact" style={styles.section}>
      <div style={styles.container}>

        <h2 style={styles.title}>Contact</h2>
        <p style={styles.subtitle}>
          Let’s connect — feel free to reach out for opportunities or collaborations
        </p>

        <div style={styles.grid}>

          {/* Contact Info */}
          <div
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow =
                "0 20px 40px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <h3 style={styles.cardTitle}>Get in Touch</h3>

            <div style={styles.infoItem}>
              <FaEnvelope style={styles.icon} />
              <a
                href="mailto:narendragokeda10@gmail.com"
                style={styles.link}
              >
                narendragokeda10@gmail.com
              </a>
            </div>

            <div style={styles.infoItem}>
              <FaPhoneAlt style={styles.icon} />
              <span>+91 9390581032</span>
            </div>

            <div style={styles.socials}>
              <a href="https://github.com/" target="_blank">
                <FaGithub style={styles.socialIcon} />
              </a>
              <a href="https://www.linkedin.com/" target="_blank">
                <FaLinkedin style={styles.socialIcon} />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow =
                "0 20px 40px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <h3 style={styles.cardTitle}>Send a Message</h3>

            <form>
              <div style={styles.formGroup}>
                <input
                  type="text"
                  placeholder="Your Name"
                  style={styles.input}
                  required
                />
              </div>

              <div style={styles.formGroup}>
                <input
                  type="email"
                  placeholder="Your Email"
                  style={styles.input}
                  required
                />
              </div>

              <div style={styles.formGroup}>
                <textarea
                  rows={4}
                  placeholder="Your Message"
                  style={styles.textarea}
                  required
                ></textarea>
              </div>

              <button type="submit" style={styles.button}>
                Send Message
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
