import { LayoutGrid, List, Filter } from "lucide-react";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

const STATUSES = ["all", "active", "paused", "archived"] as const;
const PRIORITIES = ["all", "low", "medium", "high", "critical"] as const;

export function ProjectFilters() {
  const {
    statusFilter, setStatusFilter,
    priorityFilter, setPriorityFilter,
    projectViewMode, setProjectViewMode,
  } = useApp();

  return (
    <div className="flex items-center gap-2 mb-4">
      <Filter className="w-3.5 h-3.5 text-zinc-400" />

      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value as any)}
        className="h-8 px-2.5 rounded-md border border-zinc-200 text-xs bg-white"
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s === "all" ? "All status" : s}</option>
        ))}
      </select>

      <select
        value={priorityFilter}
        onChange={(e) => setPriorityFilter(e.target.value as any)}
        className="h-8 px-2.5 rounded-md border border-zinc-200 text-xs bg-white"
      >
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>{p === "all" ? "All priority" : p}</option>
        ))}
      </select>

      <div className="ml-auto flex border border-zinc-200 rounded-md p-0.5 bg-white">
        {(["card", "table"] as const).map((m) => {
          const Icon = m === "card" ? LayoutGrid : List;
          return (
            <button
              key={m}
              onClick={() => setProjectViewMode(m)}
              className={cn(
                "h-7 px-2 rounded text-xs flex items-center gap-1",
                projectViewMode === m ? "bg-zinc-100 text-zinc-900" : "text-zinc-500 hover:text-zinc-700",
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {m}
            </button>
          );
        })}
      </div>
    </div>
  );
}
