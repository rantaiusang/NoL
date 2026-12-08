import { Hero } from "@/components/sections/Hero";
import { Introduction } from "@/components/sections/Introduction";
import { FocusAreas } from "@/components/sections/FocusAreas";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ResearchPreview } from "@/components/sections/ResearchPreview";
import { Direction } from "@/components/sections/Direction";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <FocusAreas />
      <FeaturedProjects />
      <ResearchPreview />
      <Direction />
      <ContactCTA />
    </>
  );
}
