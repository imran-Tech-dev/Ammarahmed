import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Skills", "/skills"],
  ["Resume", "/resume"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition ${isActive ? "text-purple-300" : "text-zinc-300 hover:text-purple-300"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090711]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="text-2xl font-black tracking-tight">
          Amar<span className="text-purple-400">.</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} end={path === "/"} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </div>

        <Link to="/contact" className="hidden items-center gap-2 rounded-full bg-purple-600 px-5 py-2.5 text-sm font-semibold shadow-lg shadow-purple-900/30 transition hover:bg-purple-500 md:inline-flex">
          Contact Me <ArrowUpRight size={16} />
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-white/10 p-2 text-zinc-200 md:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#100d1b] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {links.map(([label, path]) => (
              <NavLink key={path} to={path} end={path === "/"} onClick={() => setOpen(false)} className={linkClass}>
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
