
import profileImage from "../assets/profile.webp";

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-slate-950 px-6 py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

        {/* LEFT: About Introduction */}
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            About Me
          </p>

          <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
            Get to know the developer
            <span className="text-cyan-400"> behind the code.</span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-300">
            Hello! I'm a Junior Frontend Developer passionate about
            building modern, responsive and user-friendly web
            experiences.
          </p>

          <p className="mt-5 text-base leading-8 text-slate-400">
            I work with React, JavaScript and Tailwind CSS to transform
            ideas into functional websites. I enjoy solving problems,
            learning new technologies and creating digital experiences
            that look great and work smoothly across different devices.
          </p>

          <p className="mt-5 text-base leading-8 text-slate-400">
            Through my personal projects, I've been developing my
            frontend skills and gaining practical experience building
            real-world web interfaces.
          </p>
        </div>

        {/* RIGHT: Developer Profile */}
        <div className="relative">

          {/* Background Glow */}
          <div className="absolute -inset-4 rounded-3xl bg-cyan-500/10 blur-3xl" />

          {/* Main Profile Card */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-500/5 backdrop-blur-xl">

            {/* Card Header */}
            <div className="mb-6 flex items-center justify-between border-b border-slate-700 pb-5">

              <div className="flex items-center gap-3">

                {/* Profile Photograph */}
                <div className="h-14 w-14 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 p-[2px] shadow-lg shadow-cyan-500/20">
                  <img
                    src={profileImage}
                    alt="MAJOR.DEV profile"
                    className="h-full w-full rounded-full border-2 border-slate-900 object-cover object-center"
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    MAJOR.DEV
                  </h3>
                  <p className="text-xs text-slate-400">
                    Junior Frontend Developer
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                <span className="text-xs text-green-400">
                  Available
                </span>
              </div>

            </div>

            {/* Code Editor */}
            <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950">

              {/* Editor Top Bar */}
              <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />

                <span className="ml-3 text-xs text-slate-500">
                  developer.jsx
                </span>
              </div>

              {/* Code Content */}
              <div className="space-y-3 overflow-x-auto p-5 font-mono text-xs sm:text-sm">

                <p className="text-purple-400">
                  const developer = {"{"}
                </p>

                <p className="pl-5 text-slate-300">
                  name: <span className="text-green-400">"MAJOR.DEV"</span>,
                </p>

                <p className="pl-5 text-slate-300">
                  role: <span className="text-green-400">"Junior Frontend Developer"</span>,
                </p>

                <p className="pl-5 text-slate-300">
                  skills: [
                </p>

                <p className="pl-10 text-cyan-400">
                  "React", "JavaScript",
                </p>

                <p className="pl-10 text-cyan-400">
                  "Tailwind CSS"
                </p>

                <p className="pl-5 text-slate-300">
                  ],
                </p>

                <p className="pl-5 text-slate-300">
                  passion: <span className="text-green-400">"Building for the web"</span>
                </p>

                <p className="text-purple-400">
                  {"}"};
                </p>

              </div>
            </div>

            {/* Technology Highlights */}
            <div className="mt-6">

              <p className="mb-4 text-xs font-semibold tracking-widest text-slate-500">
                CORE TECHNOLOGIES
              </p>

              <div className="flex flex-wrap gap-3">

                {["React", "JavaScript", "Tailwind CSS", "Git", "GitHub"].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                  >
                    {tech}
                  </span>
                ))}

              </div>
            </div>

            {/* Profile Action Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">

              <a
                href="https://github.com/Majormoney1821"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-cyan-400"
              >
                GitHub Profile
                <span>↗</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
              >
                Explore My Projects
                <span>→</span>
              </a>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
