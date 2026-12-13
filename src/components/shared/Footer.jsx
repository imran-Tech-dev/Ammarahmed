import { Link } from "react-router-dom";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07060d] px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
        <div>
          <p className="text-2xl font-black">Amar<span className="text-purple-400">.</span></p>
          <p className="mt-2 max-w-md text-sm leading-6 text-zinc-500">Factory Operations | Computer Skills | Web Development Trainee</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-400">
          <Link className="hover:text-purple-300" to="/">Home</Link>
          <Link className="hover:text-purple-300" to="/about">About</Link>
          <Link className="hover:text-purple-300" to="/skills">Skills</Link>
          <Link className="hover:text-purple-300" to="/strengths">Strengths</Link>
          <Link className="hover:text-purple-300" to="/resume">Resume</Link>
          <Link className="hover:text-purple-300" to="/contact">Contact</Link>
        </div>
        <a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-600 text-white transition hover:bg-purple-500" aria-label="Back to top">
          <ArrowUp size={19} />
        </a>
      </div>
      <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Amar Ahmad. All Rights Reserved.</p>
        <p className="flex flex-wrap items-center gap-4"><span className="inline-flex items-center gap-1"><Phone size={12}/> 03140465054</span><span className="inline-flex items-center gap-1"><MapPin size={12}/> Lahore, Pakistan</span></p>
      </div>
    </footer>
  );
}
