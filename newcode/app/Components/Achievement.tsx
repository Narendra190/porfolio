"use client";

import { FaCertificate, FaAward, FaLaptopCode } from "react-icons/fa";

const Achievement = () => {
  const achievements = [
    {
      icon: <FaCertificate />,
      title: "Google AI Certification (edX)",
      description:
        "Completed WebML101 – Google AI for Anyone, gaining strong foundations in AI concepts and real-world applications.",
    },
    {
      icon: <FaAward />,
      title: "Microsoft & LinkedIn – Data Analysis",
      description:
        "Earned Career Essentials in Data Analysis certification covering data interpretation, analytics, and visualization.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Infosys Certifications",
      description:
        "Certified in Basics of Python, Java Programming, and AI-First Software Engineering.",
    },
    {
      icon: <FaCertificate />,
      title: "Edunet Foundation – AI Implementations",
      description:
        "Hands-on certification focused on practical implementations of Artificial Intelligence concepts.",
    },
    {
      icon: <FaAward />,
      title: "AICTE Virtual Internships",
      description:
        "Successfully completed multiple AICTE internships in Python Full Stack and Java Full Stack Development.",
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
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "32px",
    },
    card: {
      border: "1.5px solid #000000",
      borderRadius: "16px",
      padding: "30px 26px",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
    },
    icon: {
      fontSize: "30px",
      color: "#000000",
      marginBottom: "16px",
    },
    cardTitle: {
      fontSize: "18px",
      fontWeight: 600,
      marginBottom: "10px",
      color: "#000000",
    },
    description: {
      fontSize: "15px",
      color: "#555555",
      lineHeight: "1.7",
    },
  };

  return (
    <section id="achievements" style={styles.section}>
      <div style={styles.container}>

        <h2 style={styles.title}>Achievements & Certifications</h2>
        <p style={styles.subtitle}>
          Certifications, recognitions, and learning milestones
        </p>

        <div style={styles.grid}>
          {achievements.map((item, index) => (
            <div
              key={index}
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
              <div style={styles.icon}>{item.icon}</div>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.description}>{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievement;
