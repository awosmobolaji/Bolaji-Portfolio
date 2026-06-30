function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Get In <span className="text-cyan-400">Touch</span>
          </h2>

          <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
            I'm currently open to freelance projects, internships,
            and full-time frontend development opportunities.
            Let's build something amazing together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div className="bg-slate-800 rounded-3xl p-10">

            <h3 className="text-3xl font-bold mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">

              <div>
                <h4 className="text-cyan-400 font-semibold">Email</h4>
                <p className="text-gray-300">
                  awosmobolaji555@gmail.com
                </p>
              </div>

              <div>
                <h4 className="text-cyan-400 font-semibold">Phone</h4>
                <p className="text-gray-300">
                  +234 810 933 7983                </p>
              </div>

              <div>
                <h4 className="text-cyan-400 font-semibold">Location</h4>
                <p className="text-gray-300">
                  Lagos, Nigeria
                </p>
              </div>

              <div>
                <h4 className="text-cyan-400 font-semibold">GitHub</h4>
                <a
                  href="https://github.com/awosmobolaji"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-cyan-400"
                >
                  github.com/awosmobolaji
                </a>
              </div>

              <div>
                <h4 className="text-cyan-400 font-semibold">LinkedIn</h4>
                <a
                  href="https://www.linkedin.com/in/awos-mobolaji-35b844263/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-cyan-400"
                >
                  linkedin.com/in/awos-mobolaji
                </a>
              </div>

            </div>

          </div>

          {/* Contact Form */}
          

        </div>

      </div>
    </section>
  );
}

export default Contact;