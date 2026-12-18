import { HeroShowcase } from "@/components/three/HeroShowcase";
import { CraftAnatomy } from "@/components/three/CraftAnatomy";
import { HomeSections } from "@/components/home/HomeSections";

export default function HomePage() {
  return (
    <>
      <HeroShowcase />
      <CraftAnatomy />
      <HomeSections />
    </>
  );
}
