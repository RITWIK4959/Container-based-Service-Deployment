
import { Github } from "lucide-react";
import "../styles/projects.css";

const Projects = () => {
  const projects = [
    {
      title: "Fraud Detection in Transactions",
      description: "End-to-end fraud detection pipeline processing 250k records with 12% recall improvement through explainability-driven optimization.",
      tech: ["Scikit-learn", "XGBoost", "Streamlit"],
      highlights: ["250k+ records processed", "12% recall improvement", "Interactive dashboard"],
      github: "https://github.com/RITWIK4959",
    },
    {
      title: "Custom Gun Detection System",
      description: "TensorFlow-based firearm detector with DVC for versioning, achieving 18 FPS on consumer hardware with FastAPI endpoints.",
      tech: ["TensorFlow", "DVC", "FastAPI"],
      highlights: ["1.2k+ annotated images", "18 FPS real-time detection", "Versioned datasets"],
      github: "https://github.com/RITWIK4959",
    },
    {
      title: "RealWorldEd Platform",
      description: "Full-stack multi-agent simulation where Mentor, Client, and Reviewer agents interact through structured workflows.",
      tech: ["FastAPI", "LangChain", "React", "PostgreSQL"],
      highlights: ["Multi-agent system", "Session management", "Dynamic scenarios"],
      github: "https://github.com/RITWIK4959",
    },
    {
      title: "University Assistant",
      description: "Voice-enabled AI system with STT→LLM→TTS pipeline, PostgreSQL storage, and real-time audio transcription.",
      tech: ["FastAPI", "Streamlit", "Deepgram", "Gemini"],
      highlights: ["Voice interface", "Real-time transcription", "Low-latency responses"],
      github: "https://github.com/RITWIK4959",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header animate-fade-in">
          <h2 className="section-title neon-text">Featured Projects</h2>
          <div className="section-divider" />
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={index}
              className="card gradient-border project-card animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="project-title">{project.title}</h3>
              
              <p className="project-description">{project.description}</p>

              <div className="project-details">
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="project-highlights">
                  {project.highlights.map((highlight, i) => (
                    <li key={i}>{highlight}</li>
                  ))}
                </ul>
              </div>

              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="button button-outline button-sm neon-glow">
                  <Github size={16} style={{ marginRight: '0.5rem' }} />
                  Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
