import Hero from "./components/Hero";
import ScanTimeline from "./components/ScanTimeline";
import SkillsRadar from "./components/SkillsRadar";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Projects from "./components/Projects";

export default function App() {
  return (
    <>
      <Hero />
      <ScanTimeline />
      <SkillsRadar />
      <Experience />
      <Achievements />
      <Projects />
    </>
  );
}
