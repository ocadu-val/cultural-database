import { Suspense } from "react";
import { Languages, Database, Tag, Globe, MapPin, FileType, Building, Building2, Mail, Link as LinkIcon, Table, Users } from "lucide-react";
import { AdminDashboardCard } from "./admin-dashboard-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const tables = [
  {
    name: "Metadata",
    href: "/admin/metadata",
    description: "Manage metadata entries (datasets/catalogues)",
    icon: Table,
    key: "metadata" as const,
  },
  {
    name: "Language",
    href: "/admin/language",
    description: "Manage language options",
    icon: Languages,
    key: "language" as const,
  },
  {
    name: "Data Type",
    href: "/admin/data-type",
    description: "Manage data types",
    icon: Database,
    key: "dataType" as const,
  },
  {
    name: "Data Format",
    href: "/admin/data-format",
    description: "Manage data formats",
    icon: FileType,
    key: "dataFormat" as const,
  },
  {
    name: "Theme",
    href: "/admin/theme",
    description: "Manage themes",
    icon: Tag,
    key: "theme" as const,
  },
  {
    name: "Indigenous Community",
    href: "/admin/indigenous-community",
    description: "Manage indigenous communities",
    icon: Users,
    key: "indigenousCommunity" as const,
  },
  {
    name: "Domain",
    href: "/admin/domain",
    description: "Manage domains",
    icon: Globe,
    key: "domain" as const,
  },
  {
    name: "Location",
    href: "/admin/location",
    description: "Manage locations",
    icon: MapPin,
    key: "location" as const,
  },
  {
    name: "Organization Type",
    href: "/admin/org-type",
    description: "Manage organization types",
    icon: Building,
    key: "orgType" as const,
  },
  {
    name: "Entity",
    href: "/admin/entity",
    description: "Manage entities (organizations)",
    icon: Building2,
    key: "entity" as const,
  },
  {
    name: "Contact Point",
    href: "/admin/contact-point",
    description: "Manage contact points",
    icon: Mail,
    key: "contactPoint" as const,
  },
  {
    name: "Contact URL",
    href: "/admin/contact-url",
    description: "Manage contact URLs",
    icon: LinkIcon,
    key: "contactUrl" as const,
  },
];

function CardSkeleton({ table }: { table: (typeof tables)[0] }) {
  const Icon = table.icon;

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          <Skeleton className="h-8 w-16" />
        </div>
        <CardTitle className="mt-4">{table.name}</CardTitle>
        <CardDescription>{table.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Skeleton className="h-10 w-full" />
      </CardContent>
    </Card>
  );
}

export function AdminDashboardCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tables.map((table) => (
        <Suspense key={table.href} fallback={<CardSkeleton table={table} />}>
          <AdminDashboardCard table={table} />
        </Suspense>
      ))}
    </div>
  );
}
