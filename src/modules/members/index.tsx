import { Plus, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MEMBERS } from "@/lib/mock-data";

export function MembersRoute() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="text-xl font-semibold">Members</h2>
          <p className="text-sm text-zinc-500 mt-0.5">워크스페이스 멤버를 관리합니다.</p>
        </div>
        <Button><Plus className="w-3.5 h-3.5" />Invite</Button>
      </div>

      <div className="bg-white rounded-lg border border-zinc-200 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-zinc-100 text-xs text-zinc-500 grid grid-cols-12 gap-3">
          <div className="col-span-5">Member</div>
          <div className="col-span-3">Email</div>
          <div className="col-span-2">Role</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>
        {MEMBERS.map((m) => (
          <div key={m.id} className="px-4 py-3 border-b border-zinc-100 last:border-b-0 grid grid-cols-12 gap-3 items-center hover:bg-zinc-50">
            <div className="col-span-5 flex items-center gap-3">
              <div className="text-2xl">{m.avatar}</div>
              <div>
                <div className="text-sm font-medium">{m.name}</div>
                <div className="text-[11px] text-zinc-400">@{m.email.split("@")[0]}</div>
              </div>
            </div>
            <div className="col-span-3 text-sm text-zinc-600 flex items-center gap-1">
              <Mail className="w-3 h-3 text-zinc-400" />
              {m.email}
            </div>
            <div className="col-span-2"><Badge tone="brand">{m.role}</Badge></div>
            <div className="col-span-2 text-right">
              <button className="text-xs text-zinc-500 hover:text-zinc-900">Manage</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
