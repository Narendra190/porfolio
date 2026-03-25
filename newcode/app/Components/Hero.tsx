"use client";

import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

const Hero = () => {
  const [offsetY, setOffsetY] = useState(0);

  // Parallax scroll
  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const styles: { [key: string]: React.CSSProperties } = {
    section: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "100px 24px 40px",
      backgroundColor: "#ffffff",
      overflow: "hidden",
    },
    container: {
      maxWidth: "1100px",
      width: "100%",
      display: "grid",
      gridTemplateColumns: "1.2fr 0.8fr",
      gap: "40px",
      alignItems: "center",
    },
    title: {
      fontSize: "42px",
      fontWeight: 700,
      marginBottom: "12px",
      color: "#000000",
    },
    name: {
      color: "#000000",
    },
    subtitle: {
      fontSize: "22px",
      fontWeight: 500,
      marginBottom: "20px",
      color: "#444444",
    },
    description: {
      fontSize: "16px",
      lineHeight: "1.8",
      color: "#555555",
      maxWidth: "520px",
      marginBottom: "32px",
    },
    buttons: {
      display: "flex",
      gap: "16px",
      marginBottom: "28px",
      flexWrap: "wrap",
    },
    primaryBtn: {
      backgroundColor: "#000000",
      color: "#ffffff",
      padding: "12px 22px",
      borderRadius: "6px",
      textDecoration: "none",
      fontWeight: 500,
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
    },
    outlineBtn: {
      border: "2px solid #000000",
      color: "#000000",
      padding: "10px 20px",
      borderRadius: "6px",
      textDecoration: "none",
      fontWeight: 500,
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
    },
    socials: {
      display: "flex",
      gap: "18px",
      fontSize: "22px",
    },
    icon: {
      color: "#000000",
    },
    imageWrapper: {
      display: "flex",
      justifyContent: "center",
      transform: `translateY(${offsetY * 0.15}px)`,
      transition: "transform 0.1s linear",
    },
    image: {
      width: "280px",
      height: "280px",
      borderRadius: "50%",
      objectFit: "cover",
      filter: "grayscale(100%)",
      boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
    },
  };

  return (
    <section id="home" style={styles.section}>
      <div style={styles.container}>

        {/* Left Content */}
        <div>
          <h1 style={styles.title}>
            Hi, I’m <span style={styles.name}>Narendra Gokeda</span>
          </h1>

          <h2 style={styles.subtitle}>
            B.Tech CSE (Artificial Intelligence)
          </h2>

          <p style={styles.description}>
            AI-focused engineering student with hands-on experience in
            Machine Learning, Data Analytics, and Full-Stack Development.
            Built real-world projects like EV Charging Demand Prediction
            and AI Spam Detection using Python, Scikit-learn, Flask, and React.
          </p>

          <div style={styles.buttons}>
            <a href="#projects" style={styles.primaryBtn}>
              View Projects
            </a>
            <a
              href="https://docs.google.com/document/d/1Th_-UU3jc1lIRkBgHcZc36whBt7kveoe/edit?usp=drive_web&ouid=106428527809145434684&rtpof=true"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.outlineBtn}
            >
              Get My Resume
            </a>
          </div>

          <div style={styles.socials}>
            <a href="https://github.com/" target="_blank">
              <FaGithub style={styles.icon} />
            </a>
            <a href="https://www.linkedin.com/" target="_blank">
              <FaLinkedin style={styles.icon} />
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div style={styles.imageWrapper}>
          <img src="/Narendra.jpg" alt="Narendra Gokeda" style={styles.image} />
        </div>

      </div>
    </section>
  );
};

export default Hero;
