import { useState } from "react";
import { ProjectDialog } from "@/components/projects/project-dialog";
import { ProjectGrid } from "@/components/projects/project-grid";
import type { Project } from "@/components/projects/projects.data";

export function ProjectsPanel() {
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [lastOpenProject, setLastOpenProject] = useState<Project | null>(null);

  const handleOpenProject = (project: Project) => {
    setOpenProject(project);
    setLastOpenProject(project);
  };

  return (
    <>
      <ProjectGrid onOpenProject={handleOpenProject} />
      <ProjectDialog
        project={lastOpenProject}
        isOpen={openProject !== null}
        onClose={() => setOpenProject(null)}
      />
    </>
  );
}
