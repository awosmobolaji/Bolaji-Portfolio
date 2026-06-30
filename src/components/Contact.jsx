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
                  youremail@example.com
                </p>
              </div>

              <div>
                <h4 className="text-cyan-400 font-semibold">Phone</h4>
                <p className="text-gray-300">
                  +234 XXX XXX XXXX
                </p>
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
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-cyan-400"
                >
                  github.com/yourusername
                </a>
              </div>

              <div>
                <h4 className="text-cyan-400 font-semibold">LinkedIn</h4>
                <a
                  href="https://linkedin.com/in/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-cyan-400"
                >
                  linkedin.com/in/yourusername
                </a>
              </div>

            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-slate-800 rounded-3xl p-10">

            <h3 className="text-3xl font-bold mb-8">
              Send Me a Message
            </h3>

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-slate-700 border border-slate-600 outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-slate-700 border border-slate-600 outline-none focus:border-cyan-400"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full p-4 rounded-xl bg-slate-700 border border-slate-600 outline-none focus:border-cyan-400"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full p-4 rounded-xl bg-slate-700 border border-slate-600 outline-none focus:border-cyan-400"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-cyan-500 hover:bg-cyan-600 py-4 rounded-xl font-semibold transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;