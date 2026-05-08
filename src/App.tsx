import { useEffect } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { useApp } from "@/lib/store";
import { ProjectsRoute } from "@/modules/projects";
import { TasksRoute } from "@/modules/tasks";
import { MembersRoute } from "@/modules/members";
import { DashboardRoute } from "@/routes/Dashboard";

export function App() {
  const { route, setCreateOpen, toasts, dismissToast } = useApp();

  // Cmd+K focus search ; N => new project (when on projects route)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        document.querySelector<HTMLInputElement>('input[placeholder^="Search"]')?.focus();
      }
      if (e.key.toLowerCase() === "n" && route.name === "projects") {
        e.preventDefault();
        setCreateOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [route.name, setCreateOpen]);

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto">
          {(route.name === "projects" || route.name === "project-detail") && <ProjectsRoute />}
          {route.name === "tasks" && <TasksRoute />}
          {route.name === "members" && <MembersRoute />}
          {route.name === "dashboard" && <DashboardRoute />}
          {route.name === "settings" && (
            <div className="p-6"><h2 className="text-xl font-semibold">Settings</h2><p className="text-sm text-zinc-500 mt-1">(stub)</p></div>
          )}
        </main>
      </div>

      {/* toasts */}
      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        {toasts.map((t) => (
          <div
            key={t.id}
            onClick={() => dismissToast(t.id)}
            className={`px-4 py-2.5 rounded-lg shadow-lg text-sm cursor-pointer min-w-64
              ${t.type === "success" ? "bg-emerald-600 text-white"
                : t.type === "error" ? "bg-red-600 text-white"
                : "bg-zinc-900 text-white"}`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}
