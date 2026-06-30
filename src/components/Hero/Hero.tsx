export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full"></div>

            <img
              src="/profile.png"
              alt="Getachew Abebe"
              className="relative w-80 h-80 rounded-full object-cover border-4 border-cyan-400 shadow-2xl"
            />
          </div>
        </div>

        {/* Right Side */}
        <div>
          <p className="text-cyan-400 text-lg mb-4">
            AI Engineer · Addis Ababa, Ethiopia
          </p>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                Building Intelligent Systems
            </span>

            <br />

            for Finance, Fraud Detection,
            and Enterprise AI.
            </h1>
          <p className="text-gray-400 text-xl leading-relaxed mb-10">
            AI Engineer specializing in Machine Learning,
            Data Engineering, MLOps, Generative AI,
            Fraud Analytics, and Intelligent Financial Systems.
          </p>

          <div className="flex gap-4">
            <button className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition">
              View Projects
            </button>

            <button className="px-8 py-4 rounded-xl border border-cyan-500 hover:bg-cyan-500/10 transition">
              Download CV
            </button>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-14">

            <div>
                <h3 className="text-3xl font-bold text-cyan-400">7+</h3>
                <p className="text-gray-400">Projects</p>
            </div>

            <div>
                <h3 className="text-3xl font-bold text-cyan-400">3+</h3>
                <p className="text-gray-400">Years Research</p>
            </div>

            <div>
                <h3 className="text-3xl font-bold text-cyan-400">15+</h3>
                <p className="text-gray-400">Technologies</p>
            </div>

            <div>
                <h3 className="text-3xl font-bold text-cyan-400">100%</h3>
                <p className="text-gray-400">Commitment</p>
            </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}