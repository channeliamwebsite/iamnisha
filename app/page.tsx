import { SiteNav } from "@/components/nav/SiteNav";
import { Hero } from "@/components/hero/Hero";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Manifesto } from "@/components/sections/Manifesto";
import { Impact } from "@/components/sections/Impact";
import { Journey } from "@/components/sections/Journey";
import { Ventures } from "@/components/sections/Ventures";
import { Timeline } from "@/components/sections/Timeline";
import { Media } from "@/components/sections/Media";
import { Insights } from "@/components/sections/Insights";
import { Speaking } from "@/components/sections/Speaking";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SiteNav />
      <main id="top">
        <Hero />
        <Manifesto />
        <Impact />
        <Journey />
        <Ventures />
        <Timeline />
        <Media />
        <Insights />
        <Speaking />
      </main>
      <Contact />
    </>
  );
}
