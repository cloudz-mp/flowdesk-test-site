import { Plus, ListTodo, KanbanSquare, List as ListIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/layout/EmptyState";
import { useState } from "react";
import { MEMBERS } from "@/lib/mock-data";

const SAMPLE_TASKS = [
  { id: "t1", title: "Wireframe sync", status: "in-progress", assignee: "u1", priority: "high" },
  { id: "t2", title: "API contract review", status: "todo", assignee: "u2", priority: "medium" },
  { id: "t3", title: "Doc site theme PoC", status: "review", assignee: "u5", priority: "low" },
  { id: "t4", title: "Auth refactor", status: "done", assignee: "u4", priority: "high" },
  { id: "t5", title: "Pricing copy", status: "todo", assignee: "u3", priority: "medium" },
  { id: "t6", title: "Realtime channel test", status: "in-progress", assignee: "u2", priority: "critical" },
];

const COLS = [
  { id: "todo", label: "To do" },
  { id: "in-progress", label: "In progress" },
  { id: "review", label: "Review" },
  { id: "done", label: "Done" },
];

export function TasksRoute() {
  const [view, setView] = useState<"kanban" | "list">("kanban");
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="text-xl font-semibold">Tasks</h2>
          <p className="text-sm text-zinc-500 mt-0.5">팀의 작업을 추적하고 우선순위를 관리합니다.</p>
        </div>
        <div className="flex gap-2">
          <div className="flex border border-zinc-200 rounded-md p-0.5 bg-white">
            <button
              onClick={() => setView("kanban")}
              className={`h-7 px-2 rounded text-xs flex items-center gap-1 ${view === "kanban" ? "bg-zinc-100" : "text-zinc-500"}`}
            >
              <KanbanSquare className="w-3.5 h-3.5" />Kanban
            </button>
            <button
              onClick={() => setView("list")}
              className={`h-7 px-2 rounded text-xs flex items-center gap-1 ${view === "list" ? "bg-zinc-100" : "text-zinc-500"}`}
            >
              <ListIcon className="w-3.5 h-3.5" />List
            </button>
          </div>
          <Button><Plus className="w-3.5 h-3.5" />New Task</Button>
        </div>
      </div>

      {view === "kanban" ? (
        <div className="grid grid-cols-4 gap-3">
          {COLS.map((c) => {
            const items = SAMPLE_TASKS.filter((t) => t.status === c.id);
            return (
              <div key={c.id} className="bg-zinc-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-zinc-700">{c.label}</span>
                  <span className="text-[10px] text-zinc-400">{items.length}</span>
                </div>
                <div className="space-y-2">
                  {items.map((t) => {
                    const user = MEMBERS.find((m) => m.id === t.assignee);
                    return (
                      <div key={t.id} className="bg-white rounded-md border border-zinc-200 p-2.5 hover:border-brand-300 cursor-pointer">
                        <div className="text-sm">{t.title}</div>
                        <div className="flex items-center justify-between mt-2">
                          <Badge tone={t.priority === "critical" ? "red" : t.priority === "high" ? "amber" : "default"}>
                            {t.priority}
                          </Badge>
                          <span className="text-base">{user?.avatar}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState icon={ListTodo} title="List view" description="(stub) 동일 데이터를 표 형태로 보여주는 화면 자리." />
      )}
    </div>
  );
}
