
import { useState, useEffect } from "react";
import { Github, Linkedin, Mail, Code } from "lucide-react";
import "../styles/hero.css";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const fullText = "ML Engineer & AI Developer";
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
    //   const i = loopNum % 1;
      const fullTxt = fullText;

      setDisplayText(
        isDeleting
          ? fullTxt.substring(0, displayText.length - 1)
          : fullTxt.substring(0, displayText.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && displayText === fullTxt) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum, typingSpeed]);

  return (
    <section className="hero">
      <div className="hero-background" />
      
      <div className="container">
        <div className="hero-content animate-fade-in">
          <div>
            <span className="hero-welcome">
              Welcome to my portfolio
            </span>
          </div>
          
          <h1 className="hero-title">
            <span className="hero-gradient-text">
              Ritwik Paramesh
            </span>
          </h1>
          
          <div className="hero-typing-container">
            <p className="hero-typing-text">
              {displayText}
              <span className="animate-pulse">|</span>
            </p>
          </div>

          <p className="hero-description">
            Focused on scalable ML systems, LLM-driven automation, and high-performance AI pipelines.
            Building the future with artificial intelligence.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="button button-primary neon-glow">
              Get In Touch
            </a>
            <a href="#projects" className="button button-outline">
              View Projects
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/RITWIK4959"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link neon-glow"
              aria-label="GitHub"
            >
              <Github size={28} />
            </a>
            <a
              href="https://www.linkedin.com/in/ritwik-paramesh-medidi"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link neon-glow"
              aria-label="LinkedIn"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="https://leetcode.com/u/RITWIK4959/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link neon-glow"
              aria-label="LeetCode"
            >
              <Code size={28} />
            </a>
            <a
              href="mailto:ritwikparamesh4959@gmail.com"
              className="hero-social-link neon-glow"
              aria-label="Email"
            >
              <Mail size={28} />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator animate-bounce">
        <div className="hero-scroll-icon">
          <div className="hero-scroll-dot animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
