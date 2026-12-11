import { useState, type Ref } from "react";
import { profile } from "@/lib/site";

export function ProfilePhoto({ ref }: { ref: Ref<HTMLDivElement> }) {
  const [hasPhotoFailed, setHasPhotoFailed] = useState(false);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative aspect-square w-28 rounded-full bg-[linear-gradient(155deg,#ffffff_0%,#aeb3b9_20%,#f4f5f7_38%,#6c7178_60%,#e4e6e9_80%,#a3a8ae_100%)] shadow-[0_14px_36px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-1px_2px_rgba(0,0,0,0.35)] md:w-44"
    >
      <div className="absolute inset-2 grid place-items-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_30%_25%,#0e529b,#112447_70%)] font-heading text-2xl font-semibold tracking-wider text-[#dfe3e8] shadow-[0_0_0_2px_#0a1a36] md:text-4xl">
        {hasPhotoFailed ? (
          profile.initials
        ) : (
          <img
            src={profile.photoUrl}
            alt=""
            className="size-full object-cover"
            onError={() => setHasPhotoFailed(true)}
          />
        )}
      </div>
    </div>
  );
}
