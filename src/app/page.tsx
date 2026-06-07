import { AboutSection } from "@/components/sections/AboutSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { CareerFocusSection } from "@/components/sections/CareerFocusSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { StrengthsSection } from "@/components/sections/StrengthsSection";
import { TargetRolesSection } from "@/components/sections/TargetRolesSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <CareerFocusSection />
      <TargetRolesSection />
      <StrengthsSection />
      <SkillsSection />
      <ExperienceSection limit={5} />
      <EducationSection limit={2} />
      <CertificationsSection />
      <AchievementsSection />
      <ContactSection />
    </main>
  );
}
