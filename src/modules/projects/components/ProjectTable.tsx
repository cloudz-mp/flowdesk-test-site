import type { Project } from "../types";
import { Badge } from "@/components/ui/badge";
import { MEMBERS } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

const statusTone = { active: "green", paused: "amber", archived: "zinc" } as const;
const priorityTone = { low: "zinc", medium: "default", high: "amber", critical: "red" } as const;

export function ProjectTable({ projects, onPick }: { projects: Project[]; onPick: (id: string) => void }) {
  return (
    <div className="bg-white rounded-lg border border-zinc-200 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-zinc-50 border-b border-zinc-200 text-xs text-zinc-500">
          <tr>
            <th className="text-left font-medium px-4 py-2.5 w-[26%]">Name</th>
            <th className="text-left font-medium px-4 py-2.5 w-[12%]">Status</th>
            <th className="text-left font-medium px-4 py-2.5 w-[12%]">Priority</th>
            <th className="text-left font-medium px-4 py-2.5 w-[14%]">Owner</th>
            <th className="text-left font-medium px-4 py-2.5 w-[12%]">Due</th>
            <th className="text-left font-medium px-4 py-2.5 w-[16%]">Progress</th>
            <th className="text-left font-medium px-4 py-2.5">Tags</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => {
            const owner = MEMBERS.find((m) => m.id === p.ownerId);
            return (
              <tr
                key={p.id}
                onClick={() => onPick(p.id)}
                className="border-b border-zinc-100 last:border-b-0 hover:bg-zinc-50 cursor-pointer transition-colors"
              >
                <td className="px-4 py-3">
                  <div className="font-medium text-zinc-900">{p.name}</div>
                  <div className="text-xs text-zinc-400 font-mono">{p.slug}</div>
                </td>
                <td className="px-4 py-3"><Badge tone={statusTone[p.status]}>{p.status}</Badge></td>
                <td className="px-4 py-3"><Badge tone={priorityTone[p.priority]}>{p.priority}</Badge></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-base">{owner?.avatar}</span>
                    <span className="text-xs">{owner?.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-zinc-600">{formatDate(p.dueDate)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden flex-1 min-w-12">
                      <div className="h-full bg-brand-500 rounded-full" style={{ width: `${p.progress}%` }} />
                    </div>
                    <span className="text-[11px] tabular-nums text-zinc-500">{p.progress}%</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    {p.tags.slice(0, 3).map((t) => <Badge key={t} tone="brand">#{t}</Badge>)}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
