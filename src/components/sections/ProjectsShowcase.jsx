// Project data — update links and content here
const projects = [
  {
    title: 'Zomato Clone',
    description:
      'A backend-focused food delivery platform clone featuring restaurant management and order processing.',
    tags: ['Python', 'Backend'],
    github: 'https://github.com',
  },
  {
    title: 'Dentist Appointment Platform',
    description:
      'A clean scheduling system for patients to book, view, and manage dental clinic appointments easily.',
    tags: ['React', 'Web Dev'],
    github: 'https://github.com',
  },
  {
    title: 'AI Text Summarizer',
    description:
      'An intelligent tool that condenses long articles and text into short, readable summaries.',
    tags: ['Python', 'AI'],
    github: 'https://github.com',
  },
];

export default function ProjectsShowcase() {
  return (
    <section id="projects" className="bg-gray-900 py-20 px-4">

      {/* Section heading */}
      <div className="text-center mb-12">
        <span className="text-emerald-400 text-sm font-medium tracking-widest uppercase">
          My Work
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
          Featured Projects
        </h2>
        <p className="text-gray-400 mt-3 text-sm sm:text-base">
          Some of the real-world problems I have solved.
        </p>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-gray-800/50 border border-gray-700 rounded-2xl overflow-hidden
                       hover:-translate-y-2 hover:shadow-xl hover:border-emerald-500
                       transition-all duration-300 flex flex-col"
          >
            {/* Image placeholder */}
            <div className="h-48 w-full bg-gray-700 flex items-center justify-center text-gray-500 text-sm">
              Project Preview
            </div>

            {/* Card body */}
            <div className="p-5 flex flex-col flex-1">

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 mb-3">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-900 text-emerald-400 px-3 py-1 rounded-full text-xs font-medium border border-gray-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h3 className="text-white font-semibold text-lg mb-2">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed flex-1">
                {project.description}
              </p>

              {/* GitHub link */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm text-white hover:text-emerald-400 transition-colors duration-200 self-start"
              >
                {/* Simple arrow icon using unicode */}
                View GitHub →
              </a>

            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
