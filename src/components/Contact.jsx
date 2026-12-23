
function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-heading">
        <p>GET IN TOUCH</p>
        <h1>Contact Me</h1>
        <h3>Feel free to connect with me!</h3>
      </div>

      <div className="contact-container">
        <div className="contact-card">
          <div className="contact-icon">📧</div>
          <h2>Email</h2>
          <p>Let's connect through email</p>
          <a href="mailto:sravyaakula165@gmail.com">
            sravyaakula165@gmail.com
          </a>
        </div>

        <div className="contact-card">
          <div className="contact-icon">💻</div>
          <h2>GitHub</h2>
          <p>Explore my coding projects</p>
          <a
            href="https://github.com/sravyaakula165-afk"
            target="_blank"
            rel="noreferrer"
          >
            Visit GitHub
          </a>
        </div>

        <div className="contact-card">
          <div className="contact-icon">🔗</div>
          <h2>LinkedIn</h2>
          <p>Connect with me professionally</p>
          <a
            href="https://www.linkedin.com/in/sravya-akula-306825383/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
