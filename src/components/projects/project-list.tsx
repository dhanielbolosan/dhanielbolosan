import { projects, type Project } from "@/components/projects/projects.data";

type ProjectListProps = {
  onHoverProject: (project: Project | null) => void;
  onOpenProject: (project: Project) => void;
};

export function ProjectList({
  onHoverProject,
  onOpenProject,
}: ProjectListProps) {
  return (
    <ul className="group/list">
      {projects.map((project) => (
        <li key={project.id}>
          <button
            type="button"
            aria-label={`${project.name}, ${project.type}, ${project.year}. Open photos`}
            onClick={() => onOpenProject(project)}
            onMouseEnter={() => onHoverProject(project)}
            onMouseLeave={() => onHoverProject(null)}
            className="group/item grid w-full cursor-pointer grid-cols-[56px_1fr] grid-rows-2 items-center gap-x-4 border-b py-3 text-left transition-opacity duration-250 ease-smooth focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:h-14 md:grid-cols-[40px_1.5fr_1fr_4rem] md:grid-rows-1 md:py-0 group-hover/list:opacity-40 hover:opacity-100!"
          >
            <img
              src={project.thumbnail}
              alt=""
              loading="lazy"
              className="row-span-2 size-14 rounded-sm object-cover ring-1 ring-border md:row-span-1 md:size-10"
            />
            <span className="self-end font-medium md:self-auto md:font-normal group-hover/item:text-chrome">
              {project.name}
            </span>
            <span className="self-start text-muted-foreground md:self-auto">
              {project.type}
            </span>
            <span className="hidden text-right text-muted-foreground tabular-nums md:block">
              {project.year}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
