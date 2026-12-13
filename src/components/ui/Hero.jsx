import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Code2, Monitor, BriefcaseBusiness } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden px-5 py-20 sm:px-8 sm:py-28">
      <div className="pointer-events-none absolute -right-32 top-0 -z-10 h-[480px] w-[480px] rounded-full bg-purple-700/20 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[360px] w-[360px] rounded-full bg-fuchsia-700/10 blur-[110px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-purple-200">
            <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_12px_#c084fc]" />
            WELCOME TO MY PORTFOLIO
          </p>
          <h1 className="text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Hello, I’m <span className="block bg-gradient-to-r from-purple-300 via-fuchsia-400 to-purple-500 bg-clip-text text-transparent">Amar Ahmad</span>
          </h1>
          <h2 className="mt-6 text-xl font-semibold text-zinc-200 sm:text-2xl">Factory Operations | Computer Skills | Web Development Trainee</h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
            Hardworking and adaptable professional with four years of factory work experience and knowledge of Microsoft Word, Excel, and PowerPoint. Currently pursuing a Web Development course to develop technical skills and explore future career opportunities.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-purple-950/50 transition hover:-translate-y-1 hover:bg-purple-500">
              Contact Me <ArrowRight size={17}/>
            </Link>
            <Link to="/resume" className="inline-flex items-center gap-2 rounded-full border border-purple-400/50 px-7 py-3.5 text-sm font-bold text-purple-200 transition hover:bg-purple-500/10">
              View Resume <ArrowUpRight size={17}/>
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-6 border-t border-white/10 pt-7 text-sm text-zinc-400">
            <span className="inline-flex items-center gap-2"><BriefcaseBusiness size={17} className="text-purple-300"/> 4 Years Work Experience</span>
            <span className="inline-flex items-center gap-2"><Code2 size={17} className="text-purple-300"/> Web Development Trainee</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-5 rounded-[2rem] bg-purple-600/30 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-purple-300/25 bg-gradient-to-br from-[#211333] via-[#120e1e] to-[#090711] p-7 shadow-2xl shadow-purple-950/50 sm:p-9">
            <div className="flex items-center gap-2 border-b border-white/10 pb-5">
              <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-400"/>
              <span className="h-2.5 w-2.5 rounded-full bg-purple-400"/>
              <span className="h-2.5 w-2.5 rounded-full bg-violet-300"/>
              <span className="ml-auto text-xs text-zinc-500">profile.jsx</span>
            </div>
            <div className="py-10">
              <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full border border-purple-300/40 bg-purple-500/10 shadow-[0_0_70px_rgba(168,85,247,0.28)]">
                <Code2 size={66} strokeWidth={1.2} className="text-purple-200"/>
              </div>
              <p className="mt-7 text-center text-xs font-bold uppercase tracking-[0.25em] text-purple-300">Professional Profile</p>
              <h3 className="mt-3 text-center text-3xl font-black">Amar Ahmad</h3>
              <p className="mt-2 text-center text-sm text-zinc-400">Lahore, Pakistan</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <BriefcaseBusiness className="mb-2 text-purple-300" size={20}/>
                <p className="text-xs text-zinc-500">Experience</p>
                <p className="mt-1 font-bold">4 Years</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <Monitor className="mb-2 text-purple-300" size={20}/>
                <p className="text-xs text-zinc-500">Current Learning</p>
                <p className="mt-1 font-bold">Web Development</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
