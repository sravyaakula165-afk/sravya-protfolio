
function About() {
  return (
    <section id="about" className="about">
      <div className="about-content">

        <p className="welcome">HELLO, I'M</p>

        <h1>Sravya Akula</h1>

        <h2>B.Tech CSE - AIML Student</h2>

        <p className="about-description">
          I am passionate about Artificial Intelligence,
          Machine Learning and building innovative
          technology solutions. I enjoy learning new
          skills and developing real-world projects.
        </p>

        <div className="about-buttons">
          <a href="#projects" className="primary-btn">
            View My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/sravyaakula165-afk"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/sravya-akula-306825383/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:sravyaakula165@gmail.com">
            Email
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;
