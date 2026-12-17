import { projects, type Project } from "@/components/projects/projects.data";
import { StackLogo } from "@/components/projects/stack-logo";

const FEATURED_STACK_COUNT = 3;

export function ProjectGrid({
  onOpenProject,
}: {
  onOpenProject: (project: Project) => void;
}) {
  return (
    <ul className="group/grid grid grid-cols-2 gap-4 sm:grid-cols-3">
      {projects.map((project) => (
        <li key={project.id}>
          <button
            type="button"
            aria-label={`${project.name}, ${project.type}, ${project.year}. Open photos`}
            onClick={() => onOpenProject(project)}
            className="flex w-full cursor-pointer flex-col gap-1 rounded-xl text-left transition-opacity duration-300 ease-smooth group-hover/grid:opacity-40 hover:opacity-100! focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ring motion-reduce:transition-none"
          >
            <img
              src={project.thumbnail}
              alt=""
              loading="lazy"
              className="mb-2 aspect-square w-full rounded-lg bg-card object-cover outline outline-border -outline-offset-1"
            />
            <span className="flex items-baseline justify-between gap-4">
              <span className="font-medium">{project.name}</span>
              <span className="text-sm text-muted-foreground tabular-nums">
                {project.year}
              </span>
            </span>
            <span className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
              {project.type}
              <span className="flex gap-2">
                {project.stack
                  .slice(0, FEATURED_STACK_COUNT)
                  .map((stackIcon) => (
                    <span key={stackIcon.slug} title={stackIcon.title}>
                      <StackLogo stackIcon={stackIcon} />
                    </span>
                  ))}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
