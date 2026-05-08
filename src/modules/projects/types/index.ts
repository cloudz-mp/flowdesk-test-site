export type ProjectStatus = "active" | "paused" | "archived";
export type ProjectPriority = "low" | "medium" | "high" | "critical";

export interface Project {
  id: string;
  name: string;
  slug: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  dueDate: string;
  ownerId: string;
  tags: string[];
  progress: number;       // 0~100
  createdAt: string;
  updatedAt: string;
  memberIds: string[];
}

export interface ProjectFormValues {
  name: string;
  slug: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  dueDate: string;
  ownerId: string;
  tags: string[];
}
