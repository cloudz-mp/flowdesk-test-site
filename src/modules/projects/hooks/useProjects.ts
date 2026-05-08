import { useMemo } from "react";
import { useApp } from "@/lib/store";
import type { Project } from "../types";

/** Selector that filters by search/filters — memoized to avoid infinite-loop warning. */
export function useFilteredProjects(): Project[] {
  const projects = useApp((s) => s.projects);
  const searchQuery = useApp((s) => s.searchQuery);
  const statusFilter = useApp((s) => s.statusFilter);
  const priorityFilter = useApp((s) => s.priorityFilter);

  return useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (priorityFilter !== "all" && p.priority !== priorityFilter) return false;
      if (q) {
        const hay = (p.name + " " + p.description + " " + p.tags.join(" ")).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, searchQuery, statusFilter, priorityFilter]);
}

export function useProjectById(id: string | null): Project | null {
  const projects = useApp((s) => s.projects);
  return useMemo(
    () => (id ? projects.find((p) => p.id === id) ?? null : null),
    [projects, id],
  );
}
