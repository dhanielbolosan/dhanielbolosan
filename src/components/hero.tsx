import type { Ref } from "react";
import { profile } from "@/lib/site";
import { ProfilePhoto } from "@/components/profile-photo";

export function Hero({ photoRef }: { photoRef: Ref<HTMLDivElement> }) {
  return (
    <header className="flex flex-col-reverse gap-6 md:grid md:grid-cols-[3fr_2fr] md:items-end md:gap-x-4">
      <div>
        <h1 className="font-heading text-4xl text-balance leading-10 font-semibold tracking-[-0.035em] md:text-5xl md:leading-none">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-164 text-lg leading-7 tracking-[-0.012em] text-balance text-muted-foreground md:text-xl">
          {profile.bio}
        </p>
      </div>

      <div className="flex justify-center md:justify-self-center">
        <ProfilePhoto ref={photoRef} />
      </div>
    </header>
  );
}
