import { Mail, Phone, MapPin, Send } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";

export default function ContactSection() {
  const emailText = "ammarrajput14321432@gmail.com";
  return (
    <section id="contact" className="border-t border-white/5 bg-[#0e0b17] px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="GET IN TOUCH" title="Contact" accent="Information" description="Contact details provided in the supplied CV."/>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[#120f1d] p-7 sm:p-9">
            <h3 className="text-2xl font-bold">Amar Ahmad</h3>
            <p className="mt-2 text-sm leading-7 text-zinc-400">Factory Operations | Computer Skills | Web Development Trainee</p>
            <div className="mt-8 space-y-6">
              <div className="flex items-center gap-4"><span className="rounded-xl bg-purple-500/15 p-3 text-purple-300"><Phone size={21}/></span><div><p className="text-xs text-zinc-500">Phone</p><a href="tel:03140465054" className="mt-1 block font-medium hover:text-purple-300">03140465054</a></div></div>
              <div className="flex items-center gap-4"><span className="rounded-xl bg-purple-500/15 p-3 text-purple-300"><Mail size={21}/></span><div><p className="text-xs text-zinc-500">Email</p><p className="mt-1 break-all font-medium text-zinc-200">{emailText}</p><p className="mt-1 text-xs text-amber-300"></p></div></div>
              <div className="flex items-center gap-4"><span className="rounded-xl bg-purple-500/15 p-3 text-purple-300"><MapPin size={21}/></span><div><p className="text-xs text-zinc-500">Location</p><p className="mt-1 font-medium">Lahore, Pakistan</p></div></div>
            </div>
          </div>
          <div className="rounded-3xl border border-purple-400/20 bg-linear-to-br from-[#211333] to-[#100d19] p-7 sm:p-9">
            <h3 className="text-2xl font-bold">Send an Email</h3>
            <p className="mt-2 text-sm leading-7 text-zinc-400">Use the button below to open your email application and write a message.</p>
            <a href="mailto:" className="mt-8 inline-flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-500">
              <Send size={17}/> Open Email App
            </a>
            <p className="mt-6 text-xs leading-6 text-zinc-500">The CV email address is not fully clear in the supplied screenshot, so it has not been added as a working mail link.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
