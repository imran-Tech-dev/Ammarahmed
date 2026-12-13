import Hero from "../components/ui/Hero";
import AboutSection from "../components/ui/AboutSection";
import SkillsSection from "../components/ui/SkillsSection";
import ResumeSection from "../components/ui/ResumeSection";
import ContactSection from "../components/ui/ContactSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ResumeSection />
      <ContactSection />
    </main>
  );
}
