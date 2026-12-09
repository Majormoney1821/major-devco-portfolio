
import { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    setIsSending(true);
    setStatus({ type: "", message: "" });

    const formData = new FormData(form);

    const templateParams = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus({
        type: "success",
        message: "Your message has been sent successfully! I'll get back to you soon.",
      });

      form.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatus({
        type: "error",
        message: "Sorry, your message could not be sent. Please try again.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Let's Work <span className="text-cyan-400">Together</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400">
            Have a project in mind or an opportunity to discuss?
            I'd love to hear from you.
          </p>
        </div>

        {/* Contact Content */}
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">

          {/* Contact Information */}
          <div>
            <h3 className="mb-5 text-2xl font-bold text-white">
              Let's talk about your next project.
            </h3>

            <p className="mb-8 text-base leading-8 text-slate-400">
              I'm open to junior frontend opportunities, freelance projects
              and collaborations. Feel free to reach out.
            </p>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <p className="mb-3 text-sm text-slate-400">
                Email Address
              </p>

              <a
                href="mailto:majordevco@gmail.com"
                className="break-all text-lg font-semibold text-cyan-400 transition hover:text-cyan-300"
              >
                majordevco@gmail.com
              </a>
            </div>

            <a
              href="https://github.com/Majormoney1821"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-cyan-400"
            >
              Visit My GitHub Profile ↗
            </a>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-7">
            <h3 className="mb-6 text-xl font-bold text-white">
              Send Me a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label htmlFor="name" className="mb-2 block text-sm text-slate-300">
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-slate-300">
                  Your Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm text-slate-300">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  required
                  placeholder="What is this about?"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              {/* Success and Error Messages */}
              {status.message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg p-3 text-sm ${
                    status.type === "success"
                      ? "border border-green-500/30 bg-green-500/10 text-green-400"
                      : "border border-red-500/30 bg-red-500/10 text-red-400"
                  }`}
                >
                  {status.message}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSending}
                className="w-full rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? "Sending..." : "Send Message →"}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
