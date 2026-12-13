import SectionHeading from "../shared/SectionHeading";
import { UserRound, Target, BookOpen } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="border-y border-white/5 bg-[#0e0b17] px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="ABOUT ME" title="Professional" accent="Summary" description="A brief introduction based on the information in my resume." />
        <div className="grid gap-5 md:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl border border-purple-400/20 bg-linear-to-br from-purple-900/30 to-[#151020] p-8">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/15 text-purple-300"><UserRound size={28}/></div>
            <h3 className="text-2xl font-bold">Amar Ahmad</h3>
            <p className="mt-2 text-sm text-purple-200">Factory Operations & Web Development Trainee</p>
            <p className="mt-6 text-sm leading-7 text-zinc-400">Lahore, Pakistan</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/3 p-8">
            <div className="mb-5 flex items-center gap-3 text-purple-300"><Target size={22}/><h3 className="text-xl font-bold text-white">Professional Summary</h3></div>
            <p className="text-sm leading-8 text-zinc-300 sm:text-base">
              Hardworking and adaptable professional with four years of factory work experience and knowledge of Microsoft Word, Excel, and PowerPoint. Currently pursuing a Web Development course to develop technical skills and explore future career opportunities. Eager to apply practical experience, computer knowledge, teamwork, and a willingness to learn in a professional work environment.
            </p>
            <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-6 text-sm text-zinc-400">
              <BookOpen size={19} className="text-purple-300"/> Focused on learning and professional growth.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
