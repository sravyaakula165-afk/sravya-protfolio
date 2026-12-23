

function Projects() {

  const projects = [
    {
      title: "Smart Document Assistant",
      description:
        "An AI-based application that summarizes documents, generates questions and answers user queries from uploaded documents.",
      technologies: ["Python", "Streamlit", "RAG", "FAISS"]
    },
    {
      title: "Student Portfolio Website",
      description:
        "A personal portfolio website to showcase my skills, projects, experience and contact information.",
      technologies: ["React.js", "CSS"]
    }
  ];

  return (
    <section id="projects" className="projects">

      <div className="projects-heading">
        <p>MY WORK</p>
        <h1>My Projects</h1>
        <h3>Some projects I have worked on</h3>
      </div>

      <div className="projects-container">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((tech, i) => (
                <span key={i} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;
