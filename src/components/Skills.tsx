
import { useEffect, useRef, useState } from "react";
import "../styles/skills.css";

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const skillCategories = [
    {
      category: "Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "C++", level: 75 },
        { name: "JavaScript", level: 80 },
        { name: "SQL", level: 85 },
      ],
    },
    {
      category: "ML & DL",
      skills: [
        { name: "Scikit-learn", level: 90 },
        { name: "TensorFlow", level: 85 },
        { name: "XGBoost", level: 80 },
        { name: "CNNs & Transfer Learning", level: 85 },
      ],
    },
    {
      category: "LLMs & Retrieval",
      skills: [
        { name: "OpenAI & Gemini APIs", level: 88 },
        { name: "LangChain", level: 85 },
        { name: "RAG & Embeddings", level: 82 },
        { name: "Prompt Engineering", level: 90 },
      ],
    },
    {
      category: "Backend & MLOps",
      skills: [
        { name: "FastAPI", level: 90 },
        { name: "Flask", level: 85 },
        { name: "Docker", level: 80 },
        { name: "DVC & CI/CD", level: 78 },
      ],
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="skills-section">
      <div className="container">
        <div className="section-header animate-fade-in">
          <h2 className="section-title neon-text">Skills & Expertise</h2>
          <div className="section-divider" />
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, catIndex) => (
            <div
              key={catIndex}
              className="skill-category animate-fade-in-up"
              style={{ animationDelay: `${catIndex * 0.1}s` }}
            >
              <h3 className="skill-category-title">{category.category}</h3>
              
              <div className="skill-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    
                    <div className="skill-bar-container">
                      <div
                        className={`skill-bar ${isVisible ? 'animated' : ''}`}
                        style={
                          {
                            "--skill-width": `${skill.level}%`,
                            animationDelay: `${(catIndex * 0.1) + (skillIndex * 0.05)}s`,
                          } as React.CSSProperties
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
