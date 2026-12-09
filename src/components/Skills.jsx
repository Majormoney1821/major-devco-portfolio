
function Skills() {
  const skills = [
    {
      name: "HTML5",
      description: "Building structured and accessible web pages.",
      level: "Strong foundation",
    },
    {
      name: "CSS3",
      description: "Creating responsive layouts and modern designs.",
      level: "Strong foundation",
    },
    {
      name: "JavaScript",
      description: "Adding interactivity and dynamic functionality.",
      level: "Developing",
    },
    {
      name: "React",
      description: "Building reusable and interactive components.",
      level: "Developing",
    },
    {
      name: "Tailwind CSS",
      description: "Styling responsive interfaces efficiently.",
      level: "Developing",
    },
    {
      name: "Git & GitHub",
      description: "Managing code and tracking project changes.",
      level: "Familiar",
    },
  ];

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-slate-950 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            My Expertise
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Skills & <span className="text-cyan-400">Technologies</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400">
            The technologies and tools I use to build modern,
            responsive and user-friendly web experiences.
          </p>
        </div>

{/* Skills Cards */}
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {skills.map((skill) => (
    <div
      key={skill.name}
      className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/10"
    >
      <h3 className="mb-4 text-xl font-bold text-white transition group-hover:text-cyan-400">
        {skill.name}
      </h3>

      <p className="mb-6 text-sm leading-7 text-slate-400">
        {skill.description}
      </p>

      <span className="inline-block rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-400">
        {skill.level}
      </span>
    </div>
  ))}
</div>        

      </div>
    </section>
  );
}

export default Skills;
