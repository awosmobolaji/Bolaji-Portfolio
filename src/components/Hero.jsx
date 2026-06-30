import hero from "../assets/hero.png";

function Hero() {
  return (
    <section className="min-h-screen bg-slate-950 text-white flex items-center pt-32">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>

          <p className="text-cyan-400 text-xl mb-3">
            Hello, I'm 👋
          </p>

          <h1 className="text-6xl font-bold leading-tight">
            Bolaji <span className="text-cyan-400">Awos</span>
          </h1>

          <h2 className="text-3xl mt-5 text-gray-300">
            Frontend Developer
          </h2>

          <p className="mt-8 text-gray-400 text-lg leading-8">
            Frontend Developer with over
            <span className="text-cyan-400 font-semibold">
              {" "}2 years of experience{" "}
            </span>
            building responsive, interactive and high-performance web
            applications using React, JavaScript, Tailwind CSS and modern
            frontend technologies.
          </p>

          <div className="flex gap-5 mt-10">
            <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold transition">
              View Projects
            </button>

            <button className="border border-cyan-500 px-8 py-4 rounded-xl hover:bg-cyan-500 transition">
              Download CV
            </button>
          </div>

        </div>

        {/* Right Side */}
        <div className="flex justify-center">

          <img
            src={hero}
            alt="Bolaji Awos"
            className="w-96 rounded-3xl shadow-2xl"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;