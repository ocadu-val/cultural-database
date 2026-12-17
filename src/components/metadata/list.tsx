import { Badge } from "@/components/ui/badge";
import { Dash } from "./value";

export function List({ entries }: { entries?: { name: string | null; id: string | number }[] }) {
  const items = entries?.filter((entry) => Boolean(entry.name)) ?? [];

  if (items.length === 0) {
    return <Dash />;
  }

  return (
    <span className="flex flex-wrap gap-1">
      {items.map((entry) => (
        <Badge key={entry.id} variant="outline">
          {entry.name}
        </Badge>
      ))}
    </span>
  );
}
