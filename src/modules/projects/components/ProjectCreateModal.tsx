import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { ProjectFormFields } from "./ProjectFormFields";
import { validateProject } from "../validations/schema";
import { useApp } from "@/lib/store";
import type { ProjectFormValues } from "../types";

const empty: ProjectFormValues = {
  name: "", slug: "", description: "",
  status: "active", priority: "medium",
  dueDate: "", ownerId: "", tags: [],
};

export function ProjectCreateModal() {
  const { createOpen, setCreateOpen, addProject, toast } = useApp();
  const [values, setValues] = useState<ProjectFormValues>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const close = () => {
    setCreateOpen(false);
    setValues(empty);
    setErrors({});
  };

  const submit = () => {
    const errs = validateProject(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    addProject({ ...values, progress: 0, memberIds: [values.ownerId].filter(Boolean) });
    toast("success", `프로젝트 "${values.name}" 생성 완료`);
    close();
  };

  return (
    <Modal
      open={createOpen}
      onClose={close}
      title="새 프로젝트"
      description="새 프로젝트를 생성하고 팀과 공유하세요."
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={close}>취소</Button>
          <Button onClick={submit}>생성</Button>
        </>
      }
    >
      <ProjectFormFields
        values={values}
        errors={errors}
        onChange={(p) => setValues((v) => ({ ...v, ...p }))}
      />
    </Modal>
  );
}
