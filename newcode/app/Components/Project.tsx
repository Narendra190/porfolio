"use client";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  const projects = [
    {
      title: "EV Charging Demand Prediction",
      image: "/Ev image.png",
      description:
        "Machine learning–based system to predict electric vehicle charging demand using historical data. Includes data preprocessing, feature engineering, model training, evaluation, and visualization.",
      tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
      github: "https://github.com/Narendra190/EV_Prediction",
      liveDemo: "https://ev-prediction-5.onrender.com/",
    },
    {
      title: "AI Spam Detector",
      image: "/spam-detector.jpg",
      description:
        "Real-time spam detection system using Machine Learning and NLP techniques. Integrated with a full-stack application for live predictions and confidence-based results.",
      tech: ["Python", "NLP", "Scikit-learn", "Flask", "React"],
      github: "https://github.com/Narendra190/message-shield-ai-check",
      liveDemo: "https://your-live-demo-link.com",
    },
    {
      title: "AI Invoice Processing Agent",
      image: "/invoice-agent.jpg",
      description:
        "Automated invoice processing system using OCR and NLP to extract invoice number, dates, vendor details, and line items from scanned documents.",
      tech: ["Python", "OCR", "NLP", "Flask"],
      github: "https://github.com/",
      liveDemo: "https://your-live-demo-link.com",
    },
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
      maxWidth: "1100px",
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
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "32px",
    },
    card: {
      border: "1.5px solid #000000",
      borderRadius: "16px",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
    },
    image: {
      width: "100%",
      height: "180px",
      objectFit: "cover",
      filter: "grayscale(100%)",
      borderBottom: "1.5px solid #000000",
    },
    content: {
      padding: "24px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      height: "100%",
    },
    cardTitle: {
      fontSize: "20px",
      fontWeight: 600,
      marginBottom: "12px",
      color: "#000000",
    },
    description: {
      fontSize: "15px",
      color: "#555555",
      lineHeight: "1.7",
      marginBottom: "18px",
    },
    techStack: {
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
      marginBottom: "20px",
    },
    tech: {
      fontSize: "12px",
      padding: "6px 12px",
      border: "1px solid #000000",
      borderRadius: "999px",
      color: "#000000",
    },
    links: {
      display: "flex",
      gap: "16px",
      alignItems: "center",
    },
    link: {
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "14px",
      color: "#000000",
      textDecoration: "none",
      fontWeight: 500,
    },
  };

  return (
    <section id="projects" style={styles.section}>
      <div style={styles.container}>

        <h2 style={styles.title}>Projects</h2>
        <p style={styles.subtitle}>
          A selection of academic and real-world projects I’ve worked on
        </p>

        <div style={styles.grid}>
          {projects.map((project) => (
            <div
              key={project.title}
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
              <img
                src={project.image}
                alt={project.title}
                style={styles.image}
              />

              <div style={styles.content}>
                <div>
                  <h3 style={styles.cardTitle}>{project.title}</h3>
                  <p style={styles.description}>{project.description}</p>

                  <div style={styles.techStack}>
                    {project.tech.map((tech) => (
                      <span key={tech} style={styles.tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={styles.links}>
                  <a href={project.github} target="_blank" style={styles.link}>
                    <FaGithub /> GitHub
                  </a>
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    style={styles.link}
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
