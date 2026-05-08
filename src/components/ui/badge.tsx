import { cn } from "@/lib/utils";

type Tone = "default" | "brand" | "green" | "amber" | "red" | "zinc";

const tones: Record<Tone, string> = {
  default: "bg-zinc-100 text-zinc-700 border-zinc-200",
  brand: "bg-brand-50 text-brand-700 border-brand-100",
  green: "bg-emerald-50 text-emerald-700 border-emerald-200",
  amber: "bg-amber-50 text-amber-700 border-amber-200",
  red: "bg-red-50 text-red-700 border-red-200",
  zinc: "bg-zinc-50 text-zinc-600 border-zinc-200",
};

export function Badge({ tone = "default", className, children }: {
  tone?: Tone; className?: string; children: React.ReactNode
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
