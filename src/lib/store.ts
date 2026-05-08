import { create } from "zustand";
import { SEED_PROJECTS } from "./mock-data";
import type { Project, ProjectStatus, ProjectPriority } from "@/modules/projects/types";

export type Route =
  | { name: "dashboard" }
  | { name: "projects" }
  | { name: "project-detail"; id: string }
  | { name: "tasks" }
  | { name: "members" }
  | { name: "settings" };

interface AppState {
  route: Route;
  navigate: (r: Route) => void;
  toasts: { id: string; type: "success" | "error" | "info"; message: string }[];
  toast: (type: "success" | "error" | "info", message: string) => void;
  dismissToast: (id: string) => void;

  // Projects state
  projects: Project[];
  projectViewMode: "card" | "table";
  setProjectViewMode: (m: "card" | "table") => void;
  addProject: (p: Omit<Project, "id" | "createdAt" | "updatedAt">) => Project;
  updateProject: (id: string, patch: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  // Filters
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  statusFilter: ProjectStatus | "all";
  priorityFilter: ProjectPriority | "all";
  setStatusFilter: (s: ProjectStatus | "all") => void;
  setPriorityFilter: (p: ProjectPriority | "all") => void;

  // UI state
  createOpen: boolean;
  setCreateOpen: (v: boolean) => void;
  editingId: string | null;
  setEditingId: (id: string | null) => void;
}

let _id = 100;
const nextId = () => `p${++_id}`;

export const useApp = create<AppState>((set) => ({
  route: { name: "projects" },
  navigate: (r) => set({ route: r }),

  toasts: [],
  toast: (type, message) =>
    set((s) => ({
      toasts: [...s.toasts, { id: `t-${Date.now()}`, type, message }].slice(-5),
    })),
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  projects: SEED_PROJECTS,
  projectViewMode: "card",
  setProjectViewMode: (m) => set({ projectViewMode: m }),
  addProject: (p) => {
    const proj: Project = {
      ...p,
      id: nextId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    set((s) => ({ projects: [proj, ...s.projects] }));
    return proj;
  },
  updateProject: (id, patch) =>
    set((s) => ({
      projects: s.projects.map((p) =>
        p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p,
      ),
    })),
  deleteProject: (id) =>
    set((s) => ({ projects: s.projects.filter((p) => p.id !== id) })),

  searchQuery: "",
  setSearchQuery: (q) => set({ searchQuery: q }),
  statusFilter: "all",
  priorityFilter: "all",
  setStatusFilter: (s) => set({ statusFilter: s }),
  setPriorityFilter: (p) => set({ priorityFilter: p }),

  createOpen: false,
  setCreateOpen: (v) => set({ createOpen: v }),
  editingId: null,
  setEditingId: (id) => set({ editingId: id }),
}));
