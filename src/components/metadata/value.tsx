import { ArrowUpRightIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";

export function Dash() {
  return <span className="text-muted-foreground">—</span>;
}

export function TextValue({ value }: { value?: string | number | null }) {
  if (value === null || value === undefined || value === "" || value === "-") return <Dash />;
  return <>{value}</>;
}

export function ListValue({ values }: { values?: (string | null)[] | null }) {
  const items = values?.filter((v): v is string => Boolean(v)) ?? [];
  if (items.length === 0) return <Dash />;
  return <>{items.join(", ")}</>;
}

export function YesNo({ value, notable }: { value?: boolean | null; notable?: boolean }) {
  if (value === null || value === undefined) return <Dash />;
  if (!value) return <Badge variant="outline">No</Badge>;
  return (
    <Badge variant="secondary" className={notable ? "bg-amber-500/12 text-amber-700 dark:text-amber-400" : ""}>
      Yes
    </Badge>
  );
}

export function LinkValue({ href }: { href?: string | null }) {
  if (!href) return <Dash />;
  if (!/^https?:\/\//.test(href)) return <TextValue value={href} />;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-baseline gap-1 font-medium underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
    >
      <span className="wrap-anywhere">{href.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
      <ArrowUpRightIcon className="size-3.5 shrink-0 self-center text-muted-foreground" />
    </a>
  );
}
