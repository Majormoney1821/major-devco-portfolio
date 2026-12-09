
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">

        <Link to="/" className="text-xl font-bold tracking-wide">
          MAJOR<span className="text-blue-500">.DEVCO</span>
        </Link>

        <p className="text-center text-sm text-slate-400">
          © {new Date().getFullYear()} MAJOR.DEVCO. All rights reserved.
        </p>

        <div className="flex gap-6 text-sm text-slate-400">
          <a
            href="https://github.com/Majormoney1821"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-blue-400"
          >
            GitHub
          </a>

          <Link
            to="/contact"
            className="transition hover:text-blue-400"
          >
            Contact
          </Link>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
