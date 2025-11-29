
import { Github, Linkedin, Mail, Code } from "lucide-react";
import "../styles/footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-socials">
            <a
              href="https://github.com/RITWIK4959"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/ritwik-paramesh-medidi"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://leetcode.com/u/RITWIK4959/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="LeetCode"
            >
              <Code size={24} />
            </a>
            <a
              href="mailto:ritwikparamesh4959@gmail.com"
              className="footer-social-link"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
          </div>

          <div className="footer-text">
            <p>
              Designed & Built by <span className="footer-name">Ritwik Paramesh Medidi</span>
            </p>
            <p>
              © {currentYear} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
