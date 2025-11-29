
import { Briefcase } from "lucide-react";
import "../styles/experience.css";

const Experience = () => {
  const experiences = [
    {
      role: "AI Intern",
      company: "SkillInduce Pvt. Ltd.",
      period: "Jun 2025 – Jul 2025",
      achievements: [
        "Improved LLM-driven automation workflows, reducing content-processing time by 20–25%",
        "Built modular utilities for summarization and document parsing using Flask and Streamlit",
        "Introduced caching layer that cut redundant API usage by 15%",
      ],
    },
    {
      role: "Machine Learning Intern",
      company: "YBI Foundation",
      period: "Jul 2024 – Aug 2024",
      achievements: [
        "Processed 5k+ samples through cleaning, normalization, and anomaly detection steps",
        "Improved baseline accuracy by 8–10% through iterative feature refinement and tuning",
        "Developed interactive dashboards to visualize correlations and model performance metrics",
      ],
    },
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-header animate-fade-in">
          <h2 className="section-title neon-text">Experience</h2>
          <div className="section-divider" />
        </div>

        <div className="experience-list">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="card gradient-border experience-card animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="experience-icon-wrapper">
                <div className="experience-icon neon-glow">
                  <Briefcase />
                </div>
              </div>
              
              <div className="experience-content">
                <div className="experience-header">
                  <div>
                    <h3 className="experience-role">{exp.role}</h3>
                    <p className="experience-company">{exp.company}</p>
                  </div>
                  <span className="experience-period">
                    {exp.period}
                  </span>
                </div>
                
                <ul className="experience-achievements">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
