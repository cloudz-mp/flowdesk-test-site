import { useEffect } from "react";
import { Input, Textarea, Field } from "@/components/ui/input";
import { MEMBERS, TAGS } from "@/lib/mock-data";
import { slugify } from "../validations/schema";
import type { ProjectFormValues } from "../types";

export function ProjectFormFields({
  values, errors, onChange,
}: {
  values: ProjectFormValues;
  errors: Record<string, string>;
  onChange: (patch: Partial<ProjectFormValues>) => void;
}) {
  // auto-slug from name when slug empty
  useEffect(() => {
    if (!values.slug && values.name) onChange({ slug: slugify(values.name) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values.name]);

  const toggleTag = (t: string) => {
    const has = values.tags.includes(t);
    const next = has ? values.tags.filter((x) => x !== t) : [...values.tags, t];
    onChange({ tags: next });
  };

  return (
    <div className="space-y-4">
      <Field label="Name" required error={errors.name}>
        <Input
          value={values.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="e.g. Onboarding Redesign"
        />
      </Field>

      <Field label="Slug" required error={errors.slug} hint="자동 생성됨, 직접 수정 가능">
        <Input
          value={values.slug}
          onChange={(e) => onChange({ slug: e.target.value })}
          placeholder="onboarding-redesign"
          className="font-mono"
        />
      </Field>

      <Field label="Description" error={errors.description} hint={`${values.description.length}/500`}>
        <Textarea
          value={values.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="프로젝트 한 줄 설명"
          maxLength={500}
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Status" required error={errors.status}>
          <select
            value={values.status}
            onChange={(e) => onChange({ status: e.target.value as any })}
            className="h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none"
          >
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="archived">Archived</option>
          </select>
        </Field>
        <Field label="Priority" required error={errors.priority}>
          <select
            value={values.priority}
            onChange={(e) => onChange({ priority: e.target.value as any })}
            className="h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Owner" required error={errors.ownerId}>
          <select
            value={values.ownerId}
            onChange={(e) => onChange({ ownerId: e.target.value })}
            className="h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none"
          >
            <option value="">담당자 선택</option>
            {MEMBERS.map((m) => (
              <option key={m.id} value={m.id}>{m.avatar} {m.name} · {m.role}</option>
            ))}
          </select>
        </Field>
        <Field label="Due Date" error={errors.dueDate}>
          <Input
            type="date"
            value={values.dueDate}
            onChange={(e) => onChange({ dueDate: e.target.value })}
          />
        </Field>
      </div>

      <Field label="Tags" error={errors.tags} hint={`최대 5개 (${values.tags.length}/5)`}>
        <div className="flex flex-wrap gap-1.5">
          {TAGS.map((t) => {
            const sel = values.tags.includes(t);
            return (
              <button
                type="button"
                key={t}
                onClick={() => toggleTag(t)}
                className={`px-2 py-1 rounded-full text-xs border transition-colors ${
                  sel
                    ? "bg-brand-50 text-brand-700 border-brand-200"
                    : "bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-50"
                }`}
              >
                #{t}
              </button>
            );
          })}
        </div>
      </Field>
    </div>
  );
}
