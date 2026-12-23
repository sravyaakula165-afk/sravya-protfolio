
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2>Sravya Akula</h2>

        <p>B.Tech CSE - Artificial Intelligence and Machine Learning</p>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <a
            href="https://github.com/sravyaakula165-afk"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/sravya-akula-306825383/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Sravya Akula. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
