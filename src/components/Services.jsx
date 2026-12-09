
function Services() {

const services = [
  {
    number: "01",
    title: "Responsive Website Development",
    description:
      "Building websites that adapt smoothly to desktops, tablets and mobile devices.",
  },
  {
    number: "02",
    title: "React.js Development",
    description:
      "Creating reusable React components and interactive user interfaces.",
  },
  {
    number: "03",
    title: "Website UI Implementation",
    description:
      "Turning design ideas and visual references into clean, functional web pages.",
  },
  {
    number: "04",
    title: "Website Maintenance",
    description:
      "Helping update website content, improve layouts and fix frontend issues.",
  },
];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-slate-950 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            What I Do
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            My <span className="text-cyan-400">Services</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400">
            I build modern, responsive and user-friendly websites
            to help businesses and individuals establish their online presence.
          </p>
        </div>

        
{/* Service Cards */}
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
  {services.map((service) => (
    <div
      key={service.number}
      className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/10"
    >
      <span className="mb-8 inline-block text-4xl font-bold text-cyan-400/40 transition group-hover:text-cyan-400">
        {service.number}
      </span>

      <h3 className="mb-4 text-xl font-bold text-white transition group-hover:text-cyan-400">
        {service.title}
      </h3>

      <p className="text-sm leading-7 text-slate-400">
        {service.description}
      </p>

      <div className="mt-7 h-1 w-12 rounded-full bg-cyan-400 transition-all duration-300 group-hover:w-full" />
    </div>
  ))}
</div>


      </div>
    </section>
  );
}

export default Services;
