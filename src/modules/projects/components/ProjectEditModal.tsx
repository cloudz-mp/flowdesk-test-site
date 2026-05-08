import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { ProjectFormFields } from "./ProjectFormFields";
import { validateProject } from "../validations/schema";
import { useApp } from "@/lib/store";
import { useProjectById } from "../hooks/useProjects";
import type { ProjectFormValues } from "../types";

export function ProjectEditModal() {
  const { editingId, setEditingId, updateProject, toast } = useApp();
  const project = useProjectById(editingId);
  const [values, setValues] = useState<ProjectFormValues | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (project) {
      setValues({
        name: project.name, slug: project.slug, description: project.description,
        status: project.status, priority: project.priority,
        dueDate: project.dueDate, ownerId: project.ownerId, tags: project.tags,
      });
    } else {
      setValues(null);
    }
    setErrors({});
  }, [project?.id]);   // eslint-disable-line

  if (!project || !values) return null;

  const close = () => setEditingId(null);
  const submit = () => {
    const errs = validateProject(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    updateProject(project.id, values);
    toast("success", `"${values.name}" 수정됨`);
    close();
  };

  return (
    <Modal
      open
      onClose={close}
      title="프로젝트 편집"
      description={project.slug}
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={close}>취소</Button>
          <Button onClick={submit}>저장</Button>
        </>
      }
    >
      <ProjectFormFields
        values={values}
        errors={errors}
        onChange={(p) => setValues((v) => v && { ...v, ...p })}
      />
    </Modal>
  );
}
