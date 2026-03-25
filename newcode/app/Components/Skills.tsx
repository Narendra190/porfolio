"use client";

import {
  FaPython,
  FaJava,
  FaReact,
  FaDatabase,
} from "react-icons/fa";
import {
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiFlask,
  SiFastapi,
  SiJavascript,
} from "react-icons/si";

const Skills = () => {
  const skills = [
    { name: "Python", icon: <FaPython /> },
    { name: "Machine Learning", icon: <SiScikitlearn /> },
    { name: "Pandas", icon: <SiPandas /> },
    { name: "NumPy", icon: <SiNumpy /> },
    { name: "React / Next.js", icon: <FaReact /> },
    { name: "Flask", icon: <SiFlask /> },
    { name: "FastAPI", icon: <SiFastapi /> },
    { name: "Java", icon: <FaJava /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "Databases / SQL", icon: <FaDatabase /> },
  ];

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
      maxWidth: "1000px",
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
      gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
      gap: "30px",
    },
    card: {
      border: "1.5px solid #000000",
      borderRadius: "14px",
      padding: "30px 20px",
      textAlign: "center",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      cursor: "default",
    },
    icon: {
      fontSize: "42px",
      color: "#000000",
      marginBottom: "14px",
    },
    skillName: {
      fontSize: "15px",
      fontWeight: 600,
      color: "#000000",
      letterSpacing: "0.5px",
    },
  };

  return (
    <section id="skills" style={styles.section}>
      <div style={styles.container}>

        <h2 style={styles.title}>Skills</h2>
        <p style={styles.subtitle}>
          Technologies and tools I use to build AI-driven applications
        </p>

        <div style={styles.grid}>
          {skills.map((skill) => (
            <div
              key={skill.name}
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow =
                  "0 20px 40px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={styles.icon}>{skill.icon}</div>
              <div style={styles.skillName}>{skill.name}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
