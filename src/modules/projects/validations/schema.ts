import type { ProjectFormValues } from "../types";

export const PROJECT_VALIDATION = {
  name: { required: true, minLength: 3, maxLength: 50, pattern: /^[A-Za-z0-9가-힣 \-]+$/ },
  slug: { required: true, pattern: /^[a-z0-9-]+$/, maxLength: 50 },
  description: { required: false, maxLength: 500 },
  status: { required: true, options: ["active", "paused", "archived"] as const },
  priority: { required: true, options: ["low", "medium", "high", "critical"] as const },
  dueDate: { required: false, futureOnly: true },
  ownerId: { required: true },
  tags: { required: false, max: 5 },
};

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9가-힣 -]+/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 50);
}

export function validateProject(v: Partial<ProjectFormValues>): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!v.name?.trim()) errors.name = "이름은 필수입니다.";
  else if (v.name.length < 3) errors.name = "최소 3자 이상.";
  else if (v.name.length > 50) errors.name = "최대 50자.";
  else if (!PROJECT_VALIDATION.name.pattern.test(v.name)) errors.name = "영문/숫자/한글/공백/하이픈만 허용.";

  if (!v.slug?.trim()) errors.slug = "Slug는 필수입니다.";
  else if (!PROJECT_VALIDATION.slug.pattern.test(v.slug)) errors.slug = "소문자/숫자/하이픈만 허용.";

  if (v.description && v.description.length > 500) errors.description = "최대 500자.";

  if (!v.status) errors.status = "상태를 선택하세요.";
  if (!v.priority) errors.priority = "우선순위를 선택하세요.";
  if (!v.ownerId) errors.ownerId = "담당자를 선택하세요.";

  if (v.dueDate) {
    const due = new Date(v.dueDate).getTime();
    if (Number.isNaN(due)) errors.dueDate = "유효한 날짜가 아닙니다.";
    else if (due < Date.now() - 86400000) errors.dueDate = "미래 날짜만 입력 가능합니다.";
  }

  if (v.tags && v.tags.length > 5) errors.tags = "최대 5개까지 선택 가능합니다.";

  return errors;
}
