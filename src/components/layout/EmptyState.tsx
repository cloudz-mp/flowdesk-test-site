import type { ReactNode } from "react";

export function EmptyState({ icon: Icon, title, description, action }: {
  icon?: any; title: string; description?: string; action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {Icon && (
        <div className="w-12 h-12 rounded-xl bg-zinc-100 grid place-items-center mb-4">
          <Icon className="w-5 h-5 text-zinc-500" />
        </div>
      )}
      <h3 className="text-sm font-semibold text-zinc-900">{title}</h3>
      {description && <p className="text-xs text-zinc-500 mt-1 max-w-sm">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
