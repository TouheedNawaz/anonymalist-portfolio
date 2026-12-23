import Hero from "@/components/sections/Hero";
import Identity from "@/components/sections/Identity";
import Experiments from "@/components/sections/Experiments";
import Playground from "@/components/sections/Playground";
import Research from "@/components/sections/Research";
import HowIThink from "@/components/sections/HowIThink";
import TechStack from "@/components/sections/TechStack";
import Contact from "@/components/sections/Contact";
import HashRedirects from "@/components/sections/HashRedirects";

/**
 * Home: the full training run. Generator: Epoch 00 → 06 with the
 * Playground arcade at 03; Discriminator: Epoch 00 → 06 with How I
 * Think at 04 and no Playground. Mode-only sections unmount
 * themselves; numbering lives in lib/sections.ts. Creative Lab was
 * removed everywhere (2026-12-23). One source of truth (content/),
 * two presentations (Generator ⇄ Discriminator).
 */
export default function Home() {
  return (
    <>
      <HashRedirects />
      <Hero />
      <Identity />
      <Experiments />
      <Playground />
      <Research />
      <HowIThink />
      <TechStack />
      <Contact />
    </>
  );
}
