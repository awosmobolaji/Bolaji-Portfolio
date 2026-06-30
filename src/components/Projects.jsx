import project1 from "../assets/project1.png";

function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Featured <span className="text-cyan-400">Project</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">
            One of my featured projects demonstrates my ability to build
            responsive, modern, and visually appealing web applications
            focused on delivering an excellent user experience.
          </p>
        </div>

        {/* Project Card */}
        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 hover:border-cyan-400 transition duration-500">

          <div className="grid lg:grid-cols-2">

            {/* Project Image */}
            <div>
              <img
                src={project1}
                alt="TEFFECT Footwear"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Project Details */}
            <div className="p-10 flex flex-col justify-center">

              <p className="text-cyan-400 uppercase tracking-widest mb-3">
                Featured Project
              </p>

              <h3 className="text-4xl font-bold mb-6">
                TEFFECT Footwear Brand
              </h3>

              <p className="text-gray-300 leading-8 mb-6">
                TEFFECT is a modern footwear brand website created to
                showcase premium footwear collections for both men and
                women. The website focuses on delivering a seamless shopping
                experience with an elegant interface, responsive layouts,
                and intuitive navigation.
              </p>

              <p className="text-gray-400 leading-8 mb-8">
                The project demonstrates my ability to build responsive
                landing pages, reusable React components, modern UI layouts,
                and mobile-first designs while maintaining clean,
                maintainable, and scalable code.
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-3 mb-10">

                <span className="bg-cyan-500 text-black px-4 py-2 rounded-full font-semibold">
                  React
                </span>

                <span className="bg-cyan-500 text-black px-4 py-2 rounded-full font-semibold">
                  JavaScript
                </span>

                <span className="bg-cyan-500 text-black px-4 py-2 rounded-full font-semibold">
                  Tailwind CSS
                </span>

                <span className="bg-cyan-500 text-black px-4 py-2 rounded-full font-semibold">
                  Vite
                </span>

                <span className="bg-cyan-500 text-black px-4 py-2 rounded-full font-semibold">
                  Responsive Design
                </span>

              </div>

              {/* Features */}
              <div className="mb-10">

                <h4 className="text-2xl font-semibold mb-4">
                  Key Features
                </h4>

                <ul className="space-y-3 text-gray-300">

                  <li>✔ Responsive design for desktop, tablet, and mobile devices</li>

                  <li>✔ Premium footwear collections for men and women</li>

                  <li>✔ Modern and clean user interface</li>

                  <li>✔ Product showcase section</li>

                  <li>✔ Smooth navigation experience</li>

                  <li>✔ Mobile-first development approach</li>

                  <li>✔ Optimized performance and accessibility</li>

                </ul>

              </div>

              {/* Buttons */}
              <div className="flex gap-5">

                <a
                  href="https://github.com/yourusername/teffect-footwear"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold transition"
                >
                  View Code
                </a>

                <a
                  href="https://your-live-demo-link.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-cyan-500 hover:bg-cyan-500 px-8 py-4 rounded-xl font-semibold transition"
                >
                  Live Demo
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Projects;