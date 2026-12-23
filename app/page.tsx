import Hero from "@/components/sections/Hero";
import Identity from "@/components/sections/Identity";
import Experiments from "@/components/sections/Experiments";
import SectionShell from "@/components/sections/SectionShell";
import { EPOCH_SECTIONS } from "@/lib/sections";

/**
 * Home: Epochs 00-02 are real sections; 03-08 remain honest shells
 * (real anchors, "building next") until their PRs land.
 */
export default function Home() {
  const shells = EPOCH_SECTIONS.filter((s) =>
    ["playground", "research", "thinking", "lab", "skills", "contact"].includes(s.id),
  );
  return (
    <>
      <Hero />
      <Identity />
      <Experiments />
      {shells.map((section) => (
        <SectionShell key={section.id} section={section} />
      ))}
    </>
  );
}
