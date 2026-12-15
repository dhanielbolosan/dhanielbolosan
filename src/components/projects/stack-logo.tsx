import type { StackIcon } from "@/components/projects/projects.data";

export function StackLogo({ stackIcon }: { stackIcon: StackIcon }) {
  return (
    <svg
      viewBox={stackIcon.viewBox ?? "0 0 24 24"}
      aria-hidden="true"
      className="size-4 shrink-0 fill-current"
    >
      <path d={stackIcon.path} />
    </svg>
  );
}
