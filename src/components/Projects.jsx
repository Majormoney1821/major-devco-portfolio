
import fashionImage from "../assets/fashion-made.png";
import taskflowImage from "../assets/taskflow.png";
import majorImage from "../assets/major.png";

function Projects() {
  const projects = [
    {
      name: "Fashion Made",
      image: fashionImage,
      category: "E-commerce Website",
      description:
        "A fashion e-commerce storefront designed to showcase clothing and provide a modern shopping experience.",
      liveLink: "https://mojor-m.vercel.app/women",
      githubLink: "https://github.com/Majormoney1821/MojorM",
      technologies: ["React", "JavaScript", "Tailwind CSS"],
    },
    {
      name: "TaskFlow",
      image: taskflowImage,
      category: "Task Management App",
      description:
        "A task management application built to help users organize tasks and manage their workflow.",
      liveLink: "https://task-manage1-drab.vercel.app/",
      githubLink: "https://github.com/Majormoney1821/task-manage1",
      technologies: ["React", "JavaScript", "Tailwind CSS"],
    },
    {
      name: "Major",
      image: majorImage,
      category: "Business Website",
      description:
        "A modern business website created to present a brand and its online presence.",
      liveLink: "https://major-z.vercel.app",
      githubLink: "https://github.com/Majormoney1821/Major",
      technologies: ["React", "JavaScript", "Tailwind CSS"],
    },
  ];

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-slate-950 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            My Work
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400">
            A selection of projects I've built while developing my
            frontend development skills and exploring modern web technologies.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              {/* Project Screenshot */}
              <div className="h-48 overflow-hidden bg-slate-800">
                <img
                  src={project.image}
                  alt={`${project.name} website screenshot`}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>

              {/* Project Information */}
              <div className="p-7">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-400">
                  {project.category}
                </p>

                <h3 className="mb-4 text-2xl font-bold text-white">
                  {project.name}
                </h3>

                <p className="mb-6 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-7 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex flex-wrap gap-4 border-t border-slate-800 pt-5">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
                  >
                    Live Demo ↗
                  </a>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-slate-300 transition hover:text-white"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
