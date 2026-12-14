import { useRef } from "react";
import { usePhotoSpotlight } from "@/hooks/use-photo-spotlight";
import { Profile } from "@/components/profile";
import { SectionTabs } from "@/components/section-tabs";

function App() {
  const photoRef = useRef<HTMLDivElement>(null);
  usePhotoSpotlight(photoRef);

  return (
    <main className="lg:grid lg:min-h-dvh lg:place-items-center lg:py-6">
      <SectionTabs profile={<Profile photoRef={photoRef} />} />
    </main>
  );
}

export default App;
