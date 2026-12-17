import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { DictionaryCard } from "@/components/admin/search-settings/dictionary-card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dictionary — Search Settings — Admin",
};

export default async function DictionaryPage() {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    redirect("/admin/sign-in");
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/admin/search" />}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Search Settings
          </Button>
        </div>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dictionary</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Manage custom words for the Meilisearch dictionary. Words added here will be recognized as single tokens during indexing.
          </p>
        </div>

        <DictionaryCard />
      </div>
    </main>
  );
}
