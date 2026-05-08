import { LayoutDashboard, FolderKanban, ListTodo, Users, Settings, Sparkles } from "lucide-react";
import { useApp, type Route } from "@/lib/store";
import { cn } from "@/lib/utils";

const ITEMS: { icon: any; label: string; route: Route }[] = [
  { icon: LayoutDashboard, label: "Dashboard", route: { name: "dashboard" } },
  { icon: FolderKanban,    label: "Projects",  route: { name: "projects" } },
  { icon: ListTodo,        label: "Tasks",     route: { name: "tasks" } },
  { icon: Users,           label: "Members",   route: { name: "members" } },
  { icon: Settings,        label: "Settings",  route: { name: "settings" } },
];

export function Sidebar() {
  const { route, navigate } = useApp();
  const active = route.name;

  return (
    <aside className="w-60 shrink-0 border-r border-zinc-200 bg-white flex flex-col">
      <div className="px-4 py-3.5 flex items-center gap-2.5 border-b border-zinc-100">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-violet-500 grid place-items-center text-white text-xs font-bold">
          F
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold leading-tight">Flowdesk</div>
          <div className="text-[11px] text-zinc-500 leading-tight">acme · workspace</div>
        </div>
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
      </div>

      <nav className="flex-1 px-2 py-3 space-y-0.5">
        {ITEMS.map((it) => {
          const isActive =
            active === it.route.name ||
            (it.route.name === "projects" && active === "project-detail");
          const Icon = it.icon;
          return (
            <button
              key={it.label}
              onClick={() => navigate(it.route)}
              className={cn(
                "w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors text-left",
                isActive
                  ? "bg-zinc-100 text-zinc-900 font-medium"
                  : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900",
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-brand-600" : "text-zinc-400")} />
              {it.label}
            </button>
          );
        })}
      </nav>

      <div className="px-3 py-3 border-t border-zinc-100">
        <div className="text-[11px] text-zinc-400 mb-1.5">Tip</div>
        <div className="text-xs text-zinc-600 leading-relaxed">
          <kbd className="px-1.5 py-0.5 rounded bg-zinc-100 text-[10px] font-mono">N</kbd>{" "}
          to create a new project.
        </div>
      </div>
    </aside>
  );
}
