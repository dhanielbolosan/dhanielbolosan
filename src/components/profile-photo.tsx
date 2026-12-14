import type { Ref } from "react";

export function ProfilePhoto({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="aspect-square w-32 shrink-0 rounded-full bg-chrome-rim p-2 shadow-chrome-rim lg:w-36"
    >
      <img
        src="/profile.webp"
        alt=""
        fetchPriority="high"
        className="size-full rounded-full bg-emblem object-cover ring-2 ring-emblem-edge"
      />
    </div>
  );
}
