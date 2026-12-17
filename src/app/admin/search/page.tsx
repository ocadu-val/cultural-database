import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getSearchSettings } from "@/actions/admin/get-search-settings";
import { SearchSettingsForm } from "@/components/admin/search-settings";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search Settings — Admin",
};

export default async function SearchSettingsPage() {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    redirect("/admin/sign-in");
  }

  const settings = await getSearchSettings();

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/admin" />}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Search Settings</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Configure the Meilisearch <code className="text-sm font-mono bg-muted px-1.5 py-0.5 rounded">datasets</code> index — searchable attributes, filters,
            sorting, ranking rules, stop words and typo tolerance.
          </p>
        </div>

        <SearchSettingsForm initialSettings={settings} />
      </div>
    </main>
  );
}
