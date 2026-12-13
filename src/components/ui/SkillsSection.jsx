import SectionHeading from "../shared/SectionHeading";
import { FileSpreadsheet, FileText, Presentation, Laptop } from "lucide-react";

const skillGroups = [
  { title: "Microsoft Excel", detail: "[Actual skills and functions]", icon: FileSpreadsheet },
  { title: "Microsoft Word", detail: "Document creation and formatting", icon: FileText },
  { title: "Microsoft PowerPoint", detail: "Presentation creation and formatting", icon: Presentation },
  { title: "Web Development", detail: "Currently pursuing Web Development training.", icon: Laptop },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="COMPUTER SKILLS" title="My" accent="Skills" description="Skills and training listed in the supplied CV."/>
        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map(({ title, detail, icon: Icon }, index) => (
            <div key={title} className="group flex gap-5 rounded-2xl border border-white/10 bg-[#120f1d] p-6 transition hover:-translate-y-1 hover:border-purple-400/50 hover:bg-[#191328]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300"><Icon size={24}/></div>
              <div>
                <p className="mb-1 text-xs font-semibold tracking-widest text-purple-300">0{index + 1}</p>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
