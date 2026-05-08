import { useState } from "react";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/lib/store";
import { useProjectById } from "../hooks/useProjects";
import { MEMBERS } from "@/lib/mock-data";
import { formatDate, relativeTime, cn } from "@/lib/utils";
import { Pencil, Trash2 } from "lucide-react";

const statusTone = { active: "green", paused: "amber", archived: "zinc" } as const;
const priorityTone = { low: "zinc", medium: "default", high: "amber", critical: "red" } as const;

type Tab = "overview" | "members" | "activity";

export function ProjectDetailDrawer() {
  const { route, navigate, setEditingId, deleteProject, toast } = useApp();
  const id = route.name === "project-detail" ? route.id : null;
  const project = useProjectById(id);
  const [tab, setTab] = useState<Tab>("overview");
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!project) return null;
  const open = !!id;
  const close = () => navigate({ name: "projects" });

  const owner = MEMBERS.find((m) => m.id === project.ownerId);
  const members = MEMBERS.filter((m) => project.memberIds.includes(m.id));

  return (
    <Drawer
      open={open}
      onClose={close}
      title={project.name}
      footer={
        confirmDelete ? (
          <>
            <Button variant="ghost" onClick={() => setConfirmDelete(false)}>취소</Button>
            <Button variant="danger" onClick={() => {
              deleteProject(project.id);
              toast("success", `"${project.name}" 삭제됨`);
              setConfirmDelete(false);
              close();
            }}>삭제 확인</Button>
          </>
        ) : (
          <>
            <Button variant="ghost" onClick={() => setConfirmDelete(true)}>
              <Trash2 className="w-3.5 h-3.5" /> 삭제
            </Button>
            <Button variant="secondary" onClick={() => setEditingId(project.id)}>
              <Pencil className="w-3.5 h-3.5" /> 편집
            </Button>
          </>
        )
      }
    >
      {/* tabs */}
      <div className="flex border-b border-zinc-100 px-5">
        {(["overview", "members", "activity"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "px-3 py-2.5 text-xs font-medium relative",
              tab === t
                ? "text-brand-700 after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:bg-brand-600"
                : "text-zinc-500 hover:text-zinc-700",
            )}
          >
            {t === "overview" ? "개요" : t === "members" ? "멤버" : "활동"}
          </button>
        ))}
      </div>

      <div className="p-5 space-y-5">
        {tab === "overview" && (
          <>
            <div className="space-y-1">
              <div className="text-[11px] text-zinc-400 font-mono">{project.slug}</div>
              <div className="flex items-center gap-1.5">
                <Badge tone={statusTone[project.status]}>{project.status}</Badge>
                <Badge tone={priorityTone[project.priority]}>{project.priority}</Badge>
              </div>
            </div>

            <p className="text-sm text-zinc-700 leading-relaxed">{project.description}</p>

            <Field label="Progress">
              <div className="flex items-center gap-3">
                <div className="h-2 bg-zinc-100 rounded-full overflow-hidden flex-1">
                  <div className="h-full bg-gradient-to-r from-brand-500 to-violet-500 rounded-full" style={{ width: `${project.progress}%` }} />
                </div>
                <span className="text-sm font-medium tabular-nums">{project.progress}%</span>
              </div>
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Owner">
                <div className="flex items-center gap-2">
                  <span className="text-base">{owner?.avatar}</span>
                  <div>
                    <div className="text-sm">{owner?.name}</div>
                    <div className="text-[11px] text-zinc-400">{owner?.role}</div>
                  </div>
                </div>
              </Field>
              <Field label="Due">
                <div className="text-sm">{formatDate(project.dueDate)}</div>
              </Field>
            </div>

            <Field label="Tags">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.length === 0 && <span className="text-xs text-zinc-400">— 없음</span>}
                {project.tags.map((t) => <Badge key={t} tone="brand">#{t}</Badge>)}
              </div>
            </Field>

            <div className="grid grid-cols-2 gap-3 text-xs text-zinc-500">
              <Field label="생성"><span className="text-zinc-700">{relativeTime(project.createdAt)}</span></Field>
              <Field label="최근 수정"><span className="text-zinc-700">{relativeTime(project.updatedAt)}</span></Field>
            </div>
          </>
        )}

        {tab === "members" && (
          <div>
            <div className="text-xs text-zinc-500 mb-3">{members.length}명 참여</div>
            <ul className="divide-y divide-zinc-100">
              {members.map((m) => (
                <li key={m.id} className="flex items-center gap-3 py-2.5">
                  <div className="text-xl">{m.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{m.name}</div>
                    <div className="text-xs text-zinc-500">{m.email}</div>
                  </div>
                  <Badge>{m.role}</Badge>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === "activity" && (
          <div className="space-y-3">
            {[
              { who: owner?.name, what: "프로젝트 진행률을 62%로 업데이트", when: "2시간 전" },
              { who: "이수민", what: "마일스톤 'beta' 완료", when: "어제" },
              { who: owner?.name, what: "태스크 12개 추가", when: "3일 전" },
              { who: "박서준", what: "프로젝트 생성", when: relativeTime(project.createdAt) },
            ].map((a, i) => (
              <div key={i} className="flex gap-3 text-sm">
                <div className="w-1.5 h-1.5 mt-2 rounded-full bg-brand-500 shrink-0" />
                <div className="flex-1">
                  <span className="font-medium">{a.who}</span>
                  <span className="text-zinc-600"> — {a.what}</span>
                  <div className="text-[11px] text-zinc-400 mt-0.5">{a.when}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Drawer>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wide text-zinc-400 font-medium mb-1">{label}</div>
      <div>{children}</div>
    </div>
  );
}
