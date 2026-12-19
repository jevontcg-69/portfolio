import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { WorkflowSimulator } from "@/components/game/WorkflowSimulator";
import { Timeline } from "@/components/sections/Timeline";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { StoryChapterRail } from "@/components/game/StoryChapterRail";

export default function Home() {
  return (
    <>
      <StoryChapterRail />
      <Hero />
      <About />
      <WorkflowSimulator />
      <Timeline />
      <Skills />
      <Projects />
      <Achievements />
      <Contact />
    </>
  );
}
