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
    <ul className="group/list -mx-2 grid gap-2">
      {projects.map((project) => (
        <li key={project.id}>
          <button
            type="button"
            aria-label={`${project.name}, ${project.type}, ${project.year}. Open photos`}
            onClick={() => onOpenProject(project)}
            onMouseEnter={() => onHoverProject(project)}
            onMouseLeave={() => onHoverProject(null)}
            className="grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-4 rounded-xl p-2 text-left transition-[opacity,background-color] duration-300 ease-smooth group-hover/list:opacity-40 hover:bg-card/70 hover:opacity-100! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <img
              src={project.thumbnail}
              alt=""
              loading="lazy"
              className="h-12 w-20 rounded-lg bg-card object-cover"
            />
            <span>
              <span className="block font-medium">{project.name}</span>
              <span className="block text-muted-foreground">
                {project.type}
              </span>
            </span>
            <span className="text-sm text-muted-foreground tabular-nums">
              {project.year}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
