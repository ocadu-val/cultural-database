import { cn } from "@/lib/utils";

export function Field({ label, wide, className, children }: { label: string; wide?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("min-w-0", wide && "sm:col-span-2", className)}>
      <dt className="text-[0.6875rem] font-semibold tracking-[0.09em] text-muted-foreground uppercase">{label}</dt>
      <dd className="mt-1.5 text-sm leading-relaxed wrap-anywhere">{children}</dd>
    </div>
  );
}
