import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { Project } from "@/components/projects/projects.data";
import { PhotoFrame } from "@/components/projects/photo-frame";
import { StackLogo } from "@/components/projects/stack-logo";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { IconChevronLeft, IconChevronRight, IconX } from "@tabler/icons-react";

const iconButtonClassName = "size-10 rounded-full";

type ProjectDialogProps = {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
};

export function ProjectDialog({
  project,
  isOpen,
  onClose,
}: ProjectDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(isNowOpen) => !isNowOpen && onClose()}>
      <DialogContent
        showCloseButton={false}
        onClick={(event) => event.target === event.currentTarget && onClose()}
        className="inset-x-0 top-0 h-dvh max-w-none translate-none grid-rows-1 place-items-center gap-0 rounded-none bg-transparent p-4 text-base ring-0 sm:max-w-none sm:p-6"
      >
        {project && <ProjectDetails key={project.id} project={project} />}
        <DialogClose
          render={
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "fixed top-4 right-4 bg-background sm:top-6 sm:right-6",
                iconButtonClassName,
              )}
            />
          }
        >
          <IconX className="size-5" />
          <span className="sr-only">Close</span>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  const [shownPhotoIndex, setShownPhotoIndex] = useState(0);
  const photoCount = project.photos.length;
  const hasSeveralPhotos = photoCount > 1;

  const showPhotoBy = (step: number) =>
    setShownPhotoIndex(
      (currentIndex) => (currentIndex + step + photoCount) % photoCount,
    );

  useEffect(() => {
    if (!hasSeveralPhotos) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") showPhotoBy(-1);
      if (event.key === "ArrowRight") showPhotoBy(1);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <div className="max-h-full w-full max-w-3xl overflow-auto overscroll-contain rounded-lg bg-background outline outline-border -outline-offset-1 duration-100 in-data-open:animate-in in-data-open:zoom-in-95 in-data-closed:animate-out in-data-closed:zoom-out-95">
      <PhotoFrame
        src={project.photos[shownPhotoIndex]}
        alt={`${project.name}, photo ${shownPhotoIndex + 1} of ${photoCount}`}
        showsWholeImage
      />
      <div className="flex flex-col gap-2 p-4 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-4">
            <DialogTitle className="text-lg font-semibold">
              {project.name}
            </DialogTitle>
            {hasSeveralPhotos && (
              <div className="-my-2 -mr-2.5 flex flex-none items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Previous photo"
                  onClick={() => showPhotoBy(-1)}
                  className={iconButtonClassName}
                >
                  <IconChevronLeft className="size-5 -translate-x-px" />
                </Button>
                <span
                  aria-live="polite"
                  className="min-w-10 text-center text-muted-foreground tabular-nums"
                >
                  {shownPhotoIndex + 1} / {photoCount}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Next photo"
                  onClick={() => showPhotoBy(1)}
                  className={iconButtonClassName}
                >
                  <IconChevronRight className="size-5 translate-x-px" />
                </Button>
              </div>
            )}
          </div>
          <p className="flex flex-wrap gap-x-4 text-sm text-muted-foreground">
            <span>{project.type}</span>
            <span>{project.dates}</span>
          </p>
        </div>
        <DialogDescription className="text-base text-foreground">
          {project.description}
        </DialogDescription>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
          {project.stack.map((stackIcon) => (
            <li key={stackIcon.slug} className="inline-flex items-center gap-1">
              <StackLogo stackIcon={stackIcon} />
              {stackIcon.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
