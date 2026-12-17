import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getEntryCount } from "@/actions/admin/get-entry-count";
import { getMetadataCount } from "@/actions/admin/get-metadata-count";
import { LucideIcon } from "lucide-react";

type TableConfig = {
  name: string;
  href: string;
  description: string;
  icon: LucideIcon;
  key:
    | "metadata"
    | "indigenousCommunity"
    | "language"
    | "dataType"
    | "dataFormat"
    | "theme"
    | "domain"
    | "location"
    | "orgType"
    | "entity"
    | "contactPoint"
    | "contactUrl";
};

export async function AdminDashboardCard({ table }: { table: TableConfig }) {
  const count = table.key === "metadata" ? await getMetadataCount() : await getEntryCount(table.key);

  const Icon = table.icon;

  return (
    <Card key={table.href} className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">{count}</span>
        </div>
        <CardTitle className="mt-4">{table.name}</CardTitle>
        <CardDescription>{table.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Link href={table.href}>
          <Button className="w-full" variant="outline">
            Manage
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
