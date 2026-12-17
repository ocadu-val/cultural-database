import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { AdminDashboardCards } from "@/components/admin/admin-dashboard-cards";
import { ReindexDialog } from "@/components/admin/reindex-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RefreshCw, Settings2 } from "lucide-react";

export default async function AdminDashboard() {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    redirect("/admin/sign-in");
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage your database tables and entries</p>
        </div>

        <AdminDashboardCards />

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-blue-200 dark:border-blue-800">
            <CardHeader>
              <div className="flex items-center justify-between">
                <RefreshCw className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <CardTitle className="mt-4">Re-index Search</CardTitle>
              <CardDescription>Sync all metadata entries to Meilisearch and remove orphaned documents</CardDescription>
            </CardHeader>
            <CardContent>
              <ReindexDialog>
                <Button className="w-full" variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Re-index Meilisearch
                </Button>
              </ReindexDialog>
            </CardContent>
          </Card>

          <Card className="border-blue-200 dark:border-blue-800">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Settings2 className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <CardTitle className="mt-4">Search Settings</CardTitle>
              <CardDescription>Configure searchable, filterable, and sortable attributes, ranking rules, stop words and typo tolerance</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline" nativeButton={false} render={<Link href="/admin/search" />}>
                <Settings2 className="h-4 w-4 mr-2" />
                Configure Search
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
