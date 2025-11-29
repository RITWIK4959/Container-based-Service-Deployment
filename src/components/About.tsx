
import { GraduationCap, Award, Users } from "lucide-react";
import "../styles/about.css";

const About = () => {
  const highlights = [
    {
      icon: <GraduationCap size={24} />,
      title: "Education",
      description: "B.Tech CSE at SRM University AP",
      detail: "CGPA: 8.89/10",
    },
    {
      icon: <Award size={24} />,
      title: "Achievements",
      description: "150+ DSA problems solved",
      detail: "National-level hackathons",
    },
    {
      icon: <Users size={24} />,
      title: "Leadership",
      description: "Associate at NextTech Lab AP",
      detail: "Team coordination & mentoring",
    },
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header animate-fade-in">
          <h2 className="section-title neon-text">About Me</h2>
          <div className="section-divider" />
        </div>

        <div className="about-content">
          <div className="about-text animate-slide-in-left">
            <p>
              I'm an ML Engineer passionate about building scalable AI systems and automating complex workflows. 
              With hands-on experience in LLM-driven applications, computer vision, and full-stack ML pipelines, 
              I thrive on turning ambitious ideas into production-ready solutions.
            </p>
            <p>
              My journey spans from fraud detection systems processing 250k+ records to real-time gun detection 
              models running at 18 FPS. I believe in writing clean, maintainable code and leveraging modern MLOps 
              practices to deliver reliable AI products.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new ML research papers, contributing to open-source 
              projects, or helping fellow developers debug their machine learning pipelines.
            </p>
          </div>

          <div className="about-highlights animate-slide-in-right">
            {highlights.map((item, index) => (
              <div key={index} className="card gradient-border highlight-card">
                <div className="highlight-icon">
                  {item.icon}
                </div>
                <div className="highlight-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <p className="highlight-detail">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
