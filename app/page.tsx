import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { DetailStrip } from "@/components/sections/DetailStrip";
import { ImageBreak } from "@/components/sections/ImageBreak";
import { AccentRibbon } from "@/components/sections/AccentRibbon";
import { Work } from "@/components/sections/Work";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <ImageBreak />
      <WhyUs />
      <DetailStrip />
      <AccentRibbon />
      <Work />
      <Process />
      <Contact />
    </>
  );
}
