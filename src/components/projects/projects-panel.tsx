import { useState } from "react";
import { ProjectDialog } from "@/components/projects/project-dialog";
import { ProjectList } from "@/components/projects/project-list";
import { ProjectPreview } from "@/components/projects/project-preview";
import type { Project } from "@/components/projects/projects.data";

export function ProjectsPanel() {
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [lastHoveredProject, setLastHoveredProject] = useState<Project | null>(
    null,
  );
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [lastOpenProject, setLastOpenProject] = useState<Project | null>(null);

  const handleHoverProject = (project: Project | null) => {
    setHoveredProject(project);
    if (project) setLastHoveredProject(project);
  };

  const handleOpenProject = (project: Project) => {
    setHoveredProject(null);
    setOpenProject(project);
    setLastOpenProject(project);
  };

  return (
    <>
      <ProjectList
        onHoverProject={handleHoverProject}
        onOpenProject={handleOpenProject}
      />
      <ProjectPreview
        project={lastHoveredProject}
        isVisible={hoveredProject !== null}
      />
      <ProjectDialog
        project={lastOpenProject}
        isOpen={openProject !== null}
        onClose={() => setOpenProject(null)}
      />
    </>
  );
}
