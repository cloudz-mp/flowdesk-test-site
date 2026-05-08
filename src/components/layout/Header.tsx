import { Search, Bell } from "lucide-react";
import { useApp } from "@/lib/store";

const TITLES: Record<string, string> = {
  dashboard: "Dashboard",
  projects: "Projects",
  "project-detail": "Project",
  tasks: "Tasks",
  members: "Members",
  settings: "Settings",
};

export function Header() {
  const { route, searchQuery, setSearchQuery } = useApp();
  const title = TITLES[route.name] ?? "";

  return (
    <header className="h-14 border-b border-zinc-200 bg-white px-6 flex items-center gap-4 shrink-0">
      <h1 className="text-base font-semibold text-zinc-900 w-40">{title}</h1>

      <div className="flex-1 max-w-md relative">
        <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400" />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search projects, tasks, members…"
          className="w-full h-8 pl-8 pr-12 rounded-md border border-zinc-200 bg-zinc-50 text-sm focus:bg-white focus:outline-none focus:border-brand-500"
        />
        <kbd className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-mono text-zinc-400 bg-white border border-zinc-200 rounded px-1 py-0.5">⌘K</kbd>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <button className="p-2 hover:bg-zinc-100 rounded-md text-zinc-600 relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-pink-400 grid place-items-center text-white text-xs font-semibold">
          ZH
        </div>
      </div>
    </header>
  );
}
