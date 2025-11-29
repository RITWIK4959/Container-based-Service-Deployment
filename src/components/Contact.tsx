import { useState } from "react";
import { Mail, MapPin } from "lucide-react";
import "../styles/contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thanks for reaching out! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactInfo = [
    {
      icon: <Mail size={20} />,
      label: "Email",
      value: "ritwikparamesh4959@gmail.com",
      href: "mailto:ritwikparamesh4959@gmail.com",
    },
    {
      icon: <MapPin size={20} />,
      label: "Location",
      value: "Andhra Pradesh, India",
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header animate-fade-in">
          <h2 className="section-title neon-text">Get In Touch</h2>
          <div className="section-divider" />
        </div>
        
        <div className="contact-intro">
          <p>
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-sidebar animate-slide-in-left">
            <div className="card gradient-border">
              <h3>Contact Information</h3>
              <div className="contact-info-list">
                {contactInfo.map((info, index) => (
                  <div key={index} className="contact-info-item">
                    <div className="contact-info-icon">{info.icon}</div>
                    <div className="contact-info-content">
                      <p>{info.label}</p>
                      {info.href ? (
                        <a href={info.href}>{info.value}</a>
                      ) : (
                        <p>{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card gradient-border contact-connect">
              <h3>Let's Connect</h3>
              <p>
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              <div className="contact-connect-buttons">
                <a href="https://www.linkedin.com/in/ritwik-paramesh-medidi" target="_blank" rel="noopener noreferrer" className="button button-primary neon-glow">
                  LinkedIn
                </a>
                <a href="https://github.com/RITWIK4959" target="_blank" rel="noopener noreferrer" className="button button-outline">
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <div className="card gradient-border contact-form-container animate-slide-in-right">
            <h3>Send a Message</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div>
                <input
                  name="name"
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input"
                />
              </div>
              <div>
                <input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="input"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="textarea"
                />
              </div>
              <button type="submit" className="button button-primary neon-glow" style={{ width: '100%' }}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
