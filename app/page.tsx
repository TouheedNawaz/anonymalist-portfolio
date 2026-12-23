import Hero from "@/components/sections/Hero";
import Identity from "@/components/sections/Identity";
import Experiments from "@/components/sections/Experiments";
import Playground from "@/components/sections/Playground";
import Research from "@/components/sections/Research";
import HowIThink from "@/components/sections/HowIThink";
import CreativeLab from "@/components/sections/CreativeLab";
import TechStack from "@/components/sections/TechStack";
import Contact from "@/components/sections/Contact";

/**
 * Home: the full training run, Epoch 00 → 08.
 * One source of truth (content/), two presentations
 * (Generator ⇄ Discriminator). Placeholders stay labelled
 * until Touheed adds his real info gradually.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Identity />
      <Experiments />
      <Playground />
      <Research />
      <HowIThink />
      <CreativeLab />
      <TechStack />
      <Contact />
    </>
  );
}
