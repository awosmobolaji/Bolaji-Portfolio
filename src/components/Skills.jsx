function Skills() {
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Bootstrap",
    "Node.js",
    "Git",
    "GitHub",
    "REST API",
  ];

  return (
    <section id="skills" className="bg-slate-950 text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4">
          My <span className="text-cyan-400">Skills</span>
        </h2>

        <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full mb-12"></div>

        <p className="text-center text-gray-400 max-w-3xl mx-auto mb-16">
          I specialize in building modern, responsive, and high-performance web
          applications using the latest frontend technologies and best coding
          practices.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-700 rounded-2xl p-6 text-center hover:border-cyan-400 hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-xl font-semibold text-cyan-400">
                {skill}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;