export default function Hero() {
  return (
    // Full-height section, content centered with flexbox
    <section
      id="home"
      className="min-h-screen bg-gray-900 flex flex-col items-center justify-center px-4 text-center"
    >

      {/* Greeting tag */}
      <span className="text-emerald-400 text-sm font-medium tracking-widest uppercase mb-4">
        Welcome to my portfolio
      </span>

      {/* Main heading */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
        Hi, I am{' '}
        <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          Rakesh.
        </span>
      </h1>

      {/* Subtitle */}
      <p className="text-gray-400 text-base sm:text-lg max-w-2xl leading-relaxed mb-10">
        A 2025 CSE Graduate, passionate web developer, and a quick learner.
        Just like in a game of cricket, I believe in strong teamwork, and I
        love solving complex puzzles in code.
      </p>

      {/* Call-to-action buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4">

        {/* Button 1 — solid */}
        <a
          href="#projects"
          className="px-6 py-3 rounded-lg bg-emerald-500 text-gray-900 font-semibold hover:bg-emerald-400 transition-colors duration-200"
        >
          View Projects
        </a>

        {/* Button 2 — outlined */}
        <a
          href="#contact"
          className="px-6 py-3 rounded-lg border border-gray-600 text-gray-300 font-semibold hover:border-emerald-500 hover:text-emerald-400 transition-colors duration-200"
        >
          Contact Me
        </a>

      </div>
    </section>
  );
}
