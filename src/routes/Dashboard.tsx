import { FolderKanban, ListTodo, Users, TrendingUp } from "lucide-react";
import { useApp } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { MEMBERS } from "@/lib/mock-data";
import { relativeTime } from "@/lib/utils";

export function DashboardRoute() {
  const { projects, navigate } = useApp();
  const active = projects.filter((p) => p.status === "active");

  const stats = [
    { icon: FolderKanban, label: "Active projects", value: active.length, tone: "brand" as const },
    { icon: ListTodo, label: "Open tasks", value: 24, tone: "green" as const },
    { icon: Users, label: "Members", value: MEMBERS.length, tone: "amber" as const },
    { icon: TrendingUp, label: "On track", value: "82%", tone: "default" as const },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-xl font-semibold">안녕하세요 👋</h2>
      <p className="text-sm text-zinc-500 mt-0.5">오늘은 active 프로젝트 {active.length}개에서 진행 중입니다.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-lg border border-zinc-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-4 h-4 text-zinc-400" />
                <Badge tone={s.tone}>+12%</Badge>
              </div>
              <div className="text-2xl font-semibold tabular-nums">{s.value}</div>
              <div className="text-xs text-zinc-500 mt-0.5">{s.label}</div>
            </div>
          );
        })}
      </div>

      <h3 className="mt-8 text-sm font-semibold text-zinc-700">최근 업데이트된 프로젝트</h3>
      <div className="mt-3 space-y-2">
        {[...projects].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 4).map((p) => (
          <button
            key={p.id}
            onClick={() => navigate({ name: "project-detail", id: p.id })}
            className="w-full text-left bg-white rounded-lg border border-zinc-200 hover:border-brand-300 px-4 py-3 flex items-center gap-3"
          >
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-zinc-900 truncate">{p.name}</div>
              <div className="text-xs text-zinc-500 truncate">{p.description}</div>
            </div>
            <div className="text-[11px] text-zinc-400 shrink-0">{relativeTime(p.updatedAt)}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
