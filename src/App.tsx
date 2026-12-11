import { useRef } from "react";
import { useMagnetSpotlight } from "@/hooks/use-magnet-spotlight";
import { Hero } from "@/components/hero";
import { SectionTabs } from "@/components/section-tabs";
import { SiteFooter } from "@/components/site-footer";

function App() {
  const spotlightAnchorRef = useRef<HTMLDivElement>(null);
  useMagnetSpotlight(spotlightAnchorRef);

  return (
    <main className="mx-auto flex min-h-dvh flex-col px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] md:w-[min(64rem,88vw)] md:justify-center md:px-0 md:py-10">
      <Hero photoRef={spotlightAnchorRef} />
      <SectionTabs />
      <SiteFooter />
    </main>
  );
}

export default App;
