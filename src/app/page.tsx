import { AboutSection } from "@/components/AboutSection";
import { ChallengesSection } from "@/components/ChallengesSection";
import { ClientsSection } from "@/components/ClientsSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InstitutionalSection } from "@/components/InstitutionalSection";
import { MethodSection } from "@/components/MethodSection";
import { PlatformSection } from "@/components/PlatformSection";
import { SolutionsSection } from "@/components/SolutionsSection";

export default function Home() {
  return (
    <div className="w-full overflow-hidden">
      <Header />
      <main className="w-full overflow-hidden">
        <Hero />
        <AboutSection />
        <ChallengesSection />
        <SolutionsSection />
        <MethodSection />
        <InstitutionalSection />
        <PlatformSection />
        <ClientsSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
