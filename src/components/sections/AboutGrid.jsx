// Skills data — easy to update in one place
const skills = [
  'Python',
  'React (Context, Hooks)',
  'JavaScript',
  'Tailwind CSS',
  'Git',
];

// Shared card base styles
const cardBase =
  'bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-3xl p-6 hover:border-emerald-500 transition-colors duration-300';

export default function AboutGrid() {
  return (
    <section id="about" className="bg-gray-900 py-20 px-4">

      {/* Section heading */}
      <div className="text-center mb-12">
        <span className="text-emerald-400 text-sm font-medium tracking-widest uppercase">
          Get to know me
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
          About Me
        </h2>
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">

        {/* Card 1 — Who am I? (spans 2 cols on desktop) */}
        <div className={`${cardBase} md:col-span-2`}>
          <p className="text-3xl mb-3">👋</p>
          <h3 className="text-lg font-semibold text-white mb-2">Who am I?</h3>
          <p className="text-gray-400 leading-relaxed text-sm">
            I am Rakesh, a 23-year-old 2025 B.Tech CSE graduate from{' '}
            <span className="text-gray-300 font-medium">
              Sree Vahini Institute of Science and Technology, Tiruvuru.
            </span>{' '}
            I am passionate about building clean applications and constantly
            learning new tools to solve real-world problems.
          </p>
        </div>

        {/* Card 2 — My Mindset (1 col) */}
        <div className={cardBase}>
          <p className="text-3xl mb-3">🏏</p>
          <h3 className="text-lg font-semibold text-white mb-2">My Mindset</h3>
          <p className="text-gray-400 leading-relaxed text-sm">
            Beyond the screen, playing cricket has taught me the core values of
            discipline and teamwork. I also enjoy solving puzzles to keep my
            logical thinking sharp.
          </p>
        </div>

        {/* Card 3 — The Toolbox (spans all 3 cols) */}
        <div className={`${cardBase} md:col-span-3`}>
          <p className="text-3xl mb-3">🧰</p>
          <h3 className="text-lg font-semibold text-white mb-4">The Toolbox</h3>

          {/* Skill badges */}
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-1.5 rounded-full text-sm font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 hover:shadow-[0_0_10px_rgba(52,211,153,0.2)] transition-all duration-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
