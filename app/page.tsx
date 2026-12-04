import VideoIntro from "./components/VideoIntro";
import Projects from "./components/Projects";
import ResearchSection from "./components/ResearchSection";
import SkillsSection from "./components/SkillsSection";
import ConnectSection from "./components/ConnectSection";
import AboutMe from "./components/AboutMe";
import GalaxyBackground from "./components/GalaxyBackground";
import GitHubStats from "./components/GitHubStats";
import LeetCodeDossier from "./components/LeetCodeDossier";
import Achievements from "./components/Achievements";
import { StorySection } from "./components/StorySection";
import { FEATURE_FLAGS } from "@/config/site.config";

const statsSectionClassName =
  "relative w-full min-w-0 max-w-[100vw] py-12 sm:py-16 md:py-20 lg:py-24 px-[max(1rem,env(safe-area-inset-left,0px))] overflow-hidden bg-transparent";

export default function Home() {
  return (
    <main id="home" className="min-h-screen min-h-[100dvh] w-full min-w-0 bg-black text-[#fcfcfc] relative overflow-x-clip">
      <div className="fixed inset-0 z-0 pointer-events-none opacity-80">
        <GalaxyBackground />
      </div>

      <div className="relative z-10 w-full min-w-0">
        <VideoIntro />

        <AboutMe />

        <Projects />

        {FEATURE_FLAGS.showResearch ? <ResearchSection /> : null}

        <SkillsSection />

        <StorySection id="stats" aria-labelledby="stats-heading" className={statsSectionClassName}>
          <GitHubStats />
          {FEATURE_FLAGS.showLeetCode ? <LeetCodeDossier /> : null}
          <Achievements />
        </StorySection>

        <ConnectSection />
      </div>
    </main>
  );
}
