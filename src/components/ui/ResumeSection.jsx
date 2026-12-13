import SectionHeading from "../shared/SectionHeading";
import { BriefcaseBusiness, GraduationCap, Languages } from "lucide-react";

export default function ResumeSection() {
  return (
    <section id="resume" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="CAREER & EDUCATION" title="My" accent="Resume" description="Work experience, education and language details from the CV."/>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[#120f1d] p-7 sm:p-8">
            <div className="mb-7 flex items-center gap-3"><span className="rounded-xl bg-purple-500/15 p-3 text-purple-300"><BriefcaseBusiness size={23}/></span><h3 className="text-2xl font-bold">Work Experience</h3></div>
            <div className="border-l-2 border-purple-500/60 pl-6">
              <p className="text-sm font-semibold text-purple-300">March 2022 – Present</p>
              <h4 className="mt-2 text-xl font-bold">Onsole Pvt (Ltd)</h4>
              <p className="mt-1 text-sm text-zinc-400">Ferozepur Road, Lahore, Pakistan</p>
              <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-6 text-zinc-300 marker:text-purple-400">
                <li>Gained four years of practical experience in a factory environment.</li>
                <li>Performed assigned duties according to workplace procedures and schedules.</li>
                <li>Developed teamwork, time management, and problem-solving skills.</li>
                <li>Followed workplace instructions and maintained professional discipline.</li>
              </ul>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#120f1d] p-7 sm:p-8">
            <div className="mb-7 flex items-center gap-3"><span className="rounded-xl bg-purple-500/15 p-3 text-purple-300"><GraduationCap size={23}/></span><h3 className="text-2xl font-bold">Education</h3></div>
            <div className="border-l-2 border-purple-500/60 pl-6">
              <p className="text-sm font-semibold text-purple-300">Matriculation (Secondary School Certificate)</p>
              <h4 className="mt-2 text-xl font-bold">White Rose Grammar High School</h4>
              <p className="mt-2 text-sm leading-6 text-zinc-400">Adda Plot, Raiwind Road, Lahore</p>
              <p className="mt-2 text-sm text-zinc-300">BISE Lahore</p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-purple-400/20 bg-gradient-to-r from-purple-900/20 to-[#120f1d] p-7 sm:p-8">
          <div className="flex items-center gap-3"><span className="rounded-xl bg-purple-500/15 p-3 text-purple-300"><Languages size={23}/></span><h3 className="text-2xl font-bold">Languages</h3></div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/20 p-4"><p className="font-semibold">Urdu</p><p className="mt-1 text-sm text-zinc-400">Native</p></div>
            <div className="rounded-xl border border-white/10 bg-black/20 p-4"><p className="font-semibold">English</p><p className="mt-1 text-sm text-zinc-400">Basic</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
