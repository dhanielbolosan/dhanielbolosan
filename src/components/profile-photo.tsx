import type { Ref } from "react";
import { profile } from "@/lib/site";

export function ProfilePhoto({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="aspect-square w-36 rounded-full bg-chrome-rim p-2 shadow-chrome-rim md:w-44"
    >
      <img
        src={profile.photoUrl}
        alt=""
        fetchPriority="high"
        className="size-full rounded-full bg-emblem object-cover ring-2 ring-emblem-edge"
      />
    </div>
  );
}
