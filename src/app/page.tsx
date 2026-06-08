import { HudBackground } from "@/components/bg/HudBackground";
import { TopNav } from "@/components/hud/TopNav";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { ProjectOrchestration } from "@/components/sections/ProjectOrchestration";
import { ProjectMemory } from "@/components/sections/ProjectMemory";
import { Process } from "@/components/sections/Process";
import { Stack } from "@/components/sections/Stack";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <HudBackground />
      <TopNav />
      <main className="relative z-10">
        <Hero />
        <Services />
        <ProjectOrchestration />
        <ProjectMemory />
        <Process />
        <Stack />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
