
function Skills() {
  const skills = [
    {
      name: "C Programming",
      description: "Understanding programming logic and problem solving",
      icon: "💻"
    },
    {
      name: "Python",
      description: "Writing programs and developing applications",
      icon: "🐍"
    },
    {
      name: "Java",
      description: "Object-oriented programming and coding",
      icon: "☕"
    },
    {
      name: "Frontend Development",
      description: "Creating websites and user interfaces",
      icon: "🌐"
    }
  ];

  return (
    <section id="skills" className="skills">

      <div className="skills-heading">
        <p>WHAT I KNOW</p>
        <h1>My Skills</h1>
        <h3>My technical skills and areas of interest</h3>
      </div>

      <div className="skills-container">

        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>

            <div className="skill-icon">
              {skill.icon}
            </div>

            <h2>{skill.name}</h2>

            <p>{skill.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;
