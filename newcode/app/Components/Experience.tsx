"use client";

const Experience = () => {
  const experiences = [
    {
      role: "Python Full Stack Developer Intern",
      org: "AICTE (Virtual Internship)",
      duration: "Apr 2025 – Jun 2025",
      points: [
        "Built full-stack web applications using Python and Flask",
        "Developed REST APIs and integrated backend logic",
        "Designed responsive front-end using HTML, CSS, and JavaScript",
        "Worked with databases and handled CRUD operations",
      ],
    },
    {
      role: "Java Full Stack Developer Intern",
      org: "AICTE (Virtual Internship)",
      duration: "Oct 2024 – Dec 2024",
      points: [
        "Developed basic full-stack applications using Java",
        "Worked with HTML, CSS, and JavaScript for UI development",
        "Implemented backend logic and application workflows",
      ],
    },
    {
      role: "Summer of AI Intern",
      org: "Swecha Telangana",
      duration: "May 2024 – Jun 2024",
      points: [
        "Learned core concepts of Artificial Intelligence and Machine Learning",
        "Worked with Neural Networks and NLP fundamentals",
        "Gained hands-on exposure to real-world AI use cases",
      ],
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
    timeline: {
      position: "relative",
      paddingLeft: "30px",
      borderLeft: "2px solid #000000",
    },
    item: {
      position: "relative",
      marginBottom: "50px",
      paddingLeft: "30px",
    },
    dot: {
      position: "absolute",
      left: "-11px",
      top: "4px",
      width: "16px",
      height: "16px",
      borderRadius: "50%",
      backgroundColor: "#000000",
    },
    role: {
      fontSize: "18px",
      fontWeight: 600,
      marginBottom: "4px",
      color: "#000000",
    },
    org: {
      fontSize: "15px",
      fontWeight: 500,
      color: "#555555",
      marginBottom: "4px",
    },
    duration: {
      fontSize: "13px",
      color: "#777777",
      marginBottom: "12px",
    },
    list: {
      paddingLeft: "18px",
      margin: 0,
    },
    listItem: {
      fontSize: "15px",
      color: "#555555",
      lineHeight: "1.7",
      marginBottom: "8px",
    },
  };

  return (
    <section id="experience" style={styles.section}>
      <div style={styles.container}>

        <h2 style={styles.title}>Experience</h2>
        <p style={styles.subtitle}>
          Internship experience and practical exposure in AI and Full Stack Development
        </p>

        <div style={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={index} style={styles.item}>
              <span style={styles.dot}></span>

              <h3 style={styles.role}>{exp.role}</h3>
              <div style={styles.org}>{exp.org}</div>
              <div style={styles.duration}>{exp.duration}</div>

              <ul style={styles.list}>
                {exp.points.map((point, i) => (
                  <li key={i} style={styles.listItem}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
