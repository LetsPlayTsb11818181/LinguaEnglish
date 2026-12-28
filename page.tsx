import { HorizonProvider } from "@/components/experience/horizon";
import { Challenge } from "@/components/sections/challenge";
import { Closing } from "@/components/sections/closing";
import { Comparison } from "@/components/sections/comparison";
import { Hero } from "@/components/sections/hero";
import { Practice } from "@/components/sections/practice";
import { Recap } from "@/components/sections/recap";
import { Structures } from "@/components/sections/structures";
import { Timeline } from "@/components/sections/timeline";
import { WarmUp } from "@/components/sections/warm-up";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { hasOriginalLogo } from "@/lib/brand";

export default function LessonPage() {
  const originalLogo = hasOriginalLogo();

  return (
    <HorizonProvider>
      <a href="#introduction" className="light-button fixed top-3 left-3 z-[80] -translate-y-[200%] focus-visible:translate-y-0">
        Skip to the lesson
      </a>
      <SiteNav originalLogo={originalLogo} />
      <main>
        <Hero originalLogo={originalLogo} />
        <WarmUp />
        <div id="grammar" data-nav="grammar" tabIndex={-1}>
          <Comparison />
          <Structures />
          <Timeline />
        </div>
        <Practice />
        <Challenge />
        <Recap />
        <Closing originalLogo={originalLogo} />
      </main>
      <SiteFooter />
    </HorizonProvider>
  );
}
