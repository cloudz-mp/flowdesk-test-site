import { Plus, FolderKanban } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/layout/EmptyState";
import { useApp } from "@/lib/store";
import { useFilteredProjects } from "./hooks/useProjects";
import { ProjectCard } from "./components/ProjectCard";
import { ProjectTable } from "./components/ProjectTable";
import { ProjectFilters } from "./components/ProjectFilters";
import { ProjectCreateModal } from "./components/ProjectCreateModal";
import { ProjectEditModal } from "./components/ProjectEditModal";
import { ProjectDetailDrawer } from "./components/ProjectDetailDrawer";

export function ProjectsRoute() {
  const { setCreateOpen, navigate, projectViewMode } = useApp();
  const projects = useFilteredProjects();

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-start justify-between mb-1">
        <div>
          <h2 className="text-xl font-semibold text-zinc-900">Projects</h2>
          <p className="text-sm text-zinc-500 mt-0.5">팀의 모든 프로젝트를 관리합니다.</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="w-3.5 h-3.5" />
          New Project
        </Button>
      </div>

      <div className="text-xs text-zinc-400 mb-5">{projects.length}개 프로젝트</div>

      <ProjectFilters />

      {projects.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="프로젝트가 없습니다"
          description="필터를 변경하거나 새 프로젝트를 만들어보세요."
          action={
            <Button onClick={() => setCreateOpen(true)}>
              <Plus className="w-3.5 h-3.5" /> New Project
            </Button>
          }
        />
      ) : projectViewMode === "card" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onClick={() => navigate({ name: "project-detail", id: p.id })} />
          ))}
        </div>
      ) : (
        <ProjectTable projects={projects} onPick={(id) => navigate({ name: "project-detail", id })} />
      )}

      <ProjectCreateModal />
      <ProjectEditModal />
      <ProjectDetailDrawer />
    </div>
  );
}
