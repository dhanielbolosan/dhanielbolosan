import { useRef } from "react";
import { useFollowPointer } from "@/hooks/use-follow-pointer";
import type { Project } from "@/components/projects/projects.data";
import { PhotoFrame } from "@/components/projects/photo-frame";

type ProjectPreviewProps = {
  project: Project | null;
  isVisible: boolean;
};

export function ProjectPreview({ project, isVisible }: ProjectPreviewProps) {
  const previewRef = useRef<HTMLDivElement>(null);
  useFollowPointer(previewRef, isVisible);

  return (
    <div
      ref={previewRef}
      aria-hidden="true"
      data-visible={isVisible || undefined}
      className="pointer-events-none fixed top-0 left-0 z-40 w-80 scale-97 overflow-hidden rounded-lg bg-card opacity-0 shadow-floating outline outline-border -outline-offset-1 transition-[opacity,scale] duration-300 ease-smooth data-visible:scale-100 data-visible:opacity-100 pointer-coarse:hidden"
    >
      {project && (
        <>
          <PhotoFrame src={project.photos[0]} alt="" />
          <div className="grid gap-1 px-3 py-2 text-muted-foreground">
            <p className="text-sm tabular-nums">{project.dates}</p>
            <p>{project.description}</p>
          </div>
        </>
      )}
    </div>
  );
}
