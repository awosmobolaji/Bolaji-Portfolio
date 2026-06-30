function About() {
  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4">
          About <span className="text-cyan-400">Me</span>
        </h2>

        <div className="w-24 h-1 bg-cyan-400 mx-auto mb-12 rounded-full"></div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">
              Frontend Developer with 2+ Years of Experience
            </h3>

            <p className="text-gray-300 leading-8 mb-5">
              Hi, I'm <span className="text-cyan-400 font-semibold">Bolaji Awos</span>,
              a passionate Frontend Developer with over 2 years of experience
              building responsive, interactive, and user-friendly web applications.
            </p>

            <p className="text-gray-300 leading-8 mb-5">
              I enjoy transforming ideas into beautiful digital experiences
              using modern frontend technologies while writing clean,
              maintainable, and scalable code.
            </p>

            <p className="text-gray-300 leading-8">
              I have experience working with HTML, CSS, JavaScript, React,
              Tailwind CSS, Bootstrap, REST APIs, Git, GitHub, and modern
              frontend development tools. I'm always learning new technologies
              to improve my skills and deliver high-quality solutions.
            </p>
          </div>

          {/* Right Side */}
          <div className="grid grid-cols-2 gap-6">

            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg text-center">
              <h3 className="text-4xl font-bold text-cyan-400">2+</h3>
              <p className="mt-2 text-gray-300">Years Experience</p>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg text-center">
              <h3 className="text-4xl font-bold text-cyan-400">1+</h3>
              <p className="mt-2 text-gray-300">Projects Completed</p>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg text-center">
              <h3 className="text-4xl font-bold text-cyan-400">100%</h3>
              <p className="mt-2 text-gray-300">Responsive Designs</p>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg text-center">
              <h3 className="text-4xl font-bold text-cyan-400">15+</h3>
              <p className="mt-2 text-gray-300">Technologies</p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;