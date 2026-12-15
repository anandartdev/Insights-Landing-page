import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { MarqueeBand } from "@/components/sections/MarqueeBand";
import { Nav } from "@/components/sections/Nav";
import { PainPoints } from "@/components/sections/PainPoints";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { StickyBar } from "@/components/sections/StickyBar";
import { TalkPanel } from "@/components/sections/TalkPanel";
import { Tracking } from "@/components/Tracking";
import { WhyUs } from "@/components/sections/WhyUs";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    <>
      <a
        href="#contact"
        className="sr-only-focusable fixed left-4 top-4 z-50 bg-accent px-4 py-3 font-semibold text-ink"
      >
        Skip to the contact form
      </a>
      <Nav />
      <main>
        <Hero />
        <LogoStrip />
        <PainPoints />
        <MarqueeBand />
        <Services />
        <Work />
        <WhyUs />
        <Process />
        <Contact />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyBar />
      <TalkPanel />
      <Tracking />
    </>
  );
}
