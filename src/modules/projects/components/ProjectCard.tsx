import { Calendar, MoreHorizontal } from "lucide-react";
import type { Project } from "../types";
import { Badge } from "@/components/ui/badge";
import { MEMBERS } from "@/lib/mock-data";
import { formatDate, relativeTime } from "@/lib/utils";

const statusTone = { active: "green", paused: "amber", archived: "zinc" } as const;
const priorityTone = { low: "zinc", medium: "default", high: "amber", critical: "red" } as const;

export function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  const owner = MEMBERS.find((m) => m.id === project.ownerId);
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick()}
      className="group cursor-pointer text-left bg-white rounded-lg border border-zinc-200 hover:border-brand-300 hover:shadow-sm p-4 flex flex-col gap-3 transition-all"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="text-xs text-zinc-400 font-mono">{project.slug}</div>
          <h3 className="text-sm font-semibold text-zinc-900 truncate">{project.name}</h3>
        </div>
        <button
          onClick={(e) => e.stopPropagation()}
          className="text-zinc-400 hover:text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="More"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-zinc-500 line-clamp-2 min-h-[2.5em]">{project.description}</p>

      <div className="flex items-center gap-1.5 flex-wrap">
        <Badge tone={statusTone[project.status]}>{project.status}</Badge>
        <Badge tone={priorityTone[project.priority]}>{project.priority}</Badge>
        {project.tags.slice(0, 2).map((t) => (
          <Badge key={t} tone="brand">#{t}</Badge>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-1">
          <span>Progress</span>
          <span className="font-medium text-zinc-700">{project.progress}%</span>
        </div>
        <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-brand-500 to-violet-500 rounded-full" style={{ width: `${project.progress}%` }} />
        </div>
      </div>

      <div className="flex items-center justify-between mt-1">
        <div className="flex items-center gap-1.5 text-xs text-zinc-500">
          <span className="text-base">{owner?.avatar}</span>
          <span>{owner?.name}</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-zinc-400">
          <Calendar className="w-3 h-3" />
          {formatDate(project.dueDate)}
        </div>
      </div>

      <div className="text-[10px] text-zinc-400 -mt-1">updated {relativeTime(project.updatedAt)}</div>
    </div>
  );
}
