import { useRef } from "react";
import { useMagnetSpotlight } from "@/hooks/use-magnet-spotlight";

function App() {
  const spotlightAnchorRef = useRef<HTMLDivElement>(null);
  useMagnetSpotlight(spotlightAnchorRef);

  return (
    <main className="grid min-h-dvh place-items-center">
      <div ref={spotlightAnchorRef} aria-hidden="true" className="size-44" />
    </main>
  );
}

export default App;
