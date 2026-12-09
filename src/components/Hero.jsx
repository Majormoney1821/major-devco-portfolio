
import { Link } from "react-router-dom";

const technologies = [
  { name: "React", mark: "R", color: "text-cyan-400" },
  { name: "JavaScript", mark: "JS", color: "text-yellow-400" },
  { name: "Tailwind CSS", mark: "TW", color: "text-cyan-300" },
  { name: "Git", mark: "G", color: "text-orange-400" },
  { name: "GitHub", mark: "GH", color: "text-white" },
  { name: "Vercel", mark: "▲", color: "text-white" },
];

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 px-6">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="mx-auto grid min-h-[760px] max-w-7xl items-center gap-12 py-24 lg:grid-cols-2">
        {/* LEFT: Hero content */}
        <div className="animate-[fadeUp_1s_ease-out_both]">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            <p className="text-xs font-semibold tracking-[0.25em] text-cyan-400">
              AVAILABLE FOR OPPORTUNITIES
            </p>
          </div>

          <h1 className="text-5xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Crafting modern,
            <br />
            responsive
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              web experiences.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            I'm a Junior Frontend Developer focused on building
            clean, responsive and user-friendly web applications
            using React, JavaScript and Tailwind CSS.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 rounded-full bg-cyan-500 px-7 py-4 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-1 hover:bg-cyan-400"
            >
              View My Projects
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              to="/contact"
              className="rounded-full border border-slate-700 px-7 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
            >
              Let's Talk
            </Link>
          </div>

          {/* Project statistics */}
          <div className="mt-16 grid max-w-xl grid-cols-3 border-t border-slate-800 pt-8">
            <div>
              <h3 className="text-3xl font-bold text-white">03</h3>
              <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                Projects built
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">React</h3>
              <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                Frontend focus
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">100%</h3>
              <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                Project-driven
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: Animated logo illustration */}
        <div className="relative mx-auto flex aspect-square w-full max-w-[430px] items-center justify-center">
          <div className="absolute inset-4 rounded-full border border-cyan-400/10" />

          <div className="absolute inset-10 animate-[orbit_18s_linear_infinite] rounded-full border border-dashed border-cyan-400/30">
            <span className="absolute -top-1 left-1/2 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_18px_#22d3ee]" />
          </div>

          <div className="absolute inset-20 animate-[orbit_12s_linear_infinite_reverse] rounded-full border border-blue-400/20">
            <span className="absolute right-3 top-1/2 h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_#60a5fa]" />
          </div>

          <div className="relative z-10 flex h-52 w-52 animate-[float_5s_ease-in-out_infinite] items-center justify-center rounded-full border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-blue-600/10 shadow-[0_0_100px_rgba(34,211,238,0.12)] backdrop-blur-xl">
            <svg
              viewBox="0 0 160 160"
              className="h-32 w-32 drop-shadow-[0_0_20px_rgba(34,211,238,0.5)]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M80 24L132 52L80 80L28 52L80 24Z" fill="#22D3EE" />
              <path d="M28 68L80 96L132 68V88L80 116L28 88V68Z" fill="#0891B2" />
              <path d="M28 104L80 132L132 104V122L80 150L28 122V104Z" fill="#2563EB" />
            </svg>
          </div>

          <span className="absolute right-12 top-16 h-3 w-3 animate-pulse rounded-full bg-cyan-400" />
          <span className="absolute bottom-20 left-12 h-2 w-2 animate-ping rounded-full bg-blue-400" />
          <span className="absolute bottom-10 right-24 h-2 w-2 rounded-full bg-cyan-300" />

          <div className="absolute -bottom-2 right-0 rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-3 shadow-xl backdrop-blur-md">
            <p className="text-xs text-slate-400">Building with</p>
            <p className="mt-1 font-semibold text-cyan-400">
              React & Tailwind
            </p>
          </div>
        </div>
      </div>

      {/* TECHNOLOGY LOGO STRIP */}
      <div className="mx-auto max-w-7xl border-t border-slate-800 py-10">
        <p className="mb-7 text-center text-xs font-semibold tracking-[0.25em] text-slate-500">
          TECHNOLOGIES I WORK WITH
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-7">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="group flex items-center gap-3 transition duration-300 hover:-translate-y-1"
            >
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 font-bold ${tech.color} transition group-hover:border-cyan-400/50`}
              >
                {tech.mark}
              </span>

              <span className="text-sm font-medium text-slate-400 transition group-hover:text-white">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
